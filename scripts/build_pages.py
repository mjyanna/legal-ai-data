"""Rebuild the static Pages catalog from the four README project tables."""
import html
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[1]
REPO = "https://github.com/mjyanna/legal-ai-data"
SECTIONS = ["Legal Agent Benchmarks", "Legal Benchmarks",
            "Legal Training Datasets", "Legal Resources & Skills"]


def clean(value):
    value = re.sub(r"<br\s*/?>", " ", value, flags=re.I)
    return " ".join(html.unescape(re.sub(r"<[^>]+>", "", value)).split())


def key(title):
    return "".join(title.split()).casefold()


def additions():
    log = subprocess.check_output(
        ["git", "log", "--reverse", "--format=%H %as", "-p", "-U0", "--", "README.md"],
        cwd=ROOT, text=True)
    result = {}
    for line in log.splitlines():
        if re.fullmatch(r"[a-f0-9]{40} \d{4}-\d\d-\d\d", line):
            commit, date = line.split()
        elif line.startswith("+### "):
            result.setdefault(key(line[5:]), (date, f"{REPO}/commit/{commit}"))
    return result


def catalog(markdown):
    markdown = markdown.replace("\u2060", "").replace("\xa0", " ")
    sections = re.split(r"^## (.+)$", markdown, flags=re.M)
    sections = dict(zip(sections[1::2], sections[2::2]))
    seen = set()
    for category, heading in enumerate(SECTIONS, 1):
        table, *parts = re.split(r"^### (.+)$", sections[heading], flags=re.M)
        details = {}
        for title, body in zip(parts[::2], parts[1::2]):
            if key(title) in seen:
                raise ValueError(f"重复项目标题 {title}")
            seen.add(key(title))
            details[key(title)] = (title.strip(), body.split('<a id="reference"')[0])
        rows = re.findall(r"<tr\b[^>]*>(.*?)</tr>", table, re.S | re.I)
        for row in rows:
            cells = re.findall(r"<td\b[^>]*>(.*?)</td>", row, re.S | re.I)
            if not cells:
                continue
            if len(cells) != (6 if category == 4 else 8):
                raise ValueError(f"{heading} 表格列数错误 {clean(cells[0])}")
            if category == 4:
                cells.insert(2, "-")
                cells.insert(6, "综合")
            label, region, paper, sources, size, tasks, field, license_text = map(clean, cells)
            if key(label) not in details:
                raise ValueError(f"{heading} 表格项目缺少对应的 ### 标题或名称重复 {label}")
            name, body = details.pop(key(label))
            links = [[html.unescape(url), clean(text)] for url, text in
                     re.findall(r"""href=["'](https?://[^"']+)["'][^>]*>(.*?)</a>""", row, re.S)]
            yield dict(category=category, name=name, region=region, paper=paper,
                       sources=sources, size=size, tasks=tasks, field=field,
                       license=license_text, links=links, body=body)
        if details:
            raise ValueError(f"{heading} 有未列入表格的项目 {list(details)}")


def render_bodies(projects):
    separator = "LEGALAIITEMBREAK"
    body = ("\n\n" + separator + "\n\n").join(p["body"] for p in projects)
    result = subprocess.check_output(
        ["pandoc", "-f", "gfm", "-t", "html", "--wrap=none", "--no-highlight"],
        input=body, text=True)
    result = re.sub(r"<img [^>]+>", "", result)

    def relative(match):
        path = match[1]
        base = "tree" if path.endswith("/") else "blob"
        return 'href="' + urljoin(f"{REPO}/{base}/main/", path) + '"'

    result = re.sub(r'href="(?!#|[a-zA-Z]+:)([^"]+)"', relative, result)
    blocks = result.split(f"<p>{separator}</p>")
    if len(blocks) != len(projects):
        raise ValueError("无法分隔项目详情，请检查 README 的代码块和 HTML 标签")
    for item, block in zip(projects, blocks):
        item["body"] = block


def build(markdown, metadata, added):
    projects = []
    for item in catalog(markdown):
        name = item["name"]
        extra = metadata.get(name, {})
        # Keep reviewed labels only while the source field remains unchanged.
        if item["tasks"] == extra.get("original_tasks"):
            item["tasks"] = extra["display_tasks"]
        date, commit = added.get(key(name), ("", ""))
        history = dict(extra.get("history", {}))
        ref = history.pop("ref", False)
        history.update(added=date, commit=commit, ref=ref, name=name)
        history.setdefault("date", "")
        projects.append(dict(category=item.pop("category"), history=history, **item))
    if not projects:
        raise ValueError("README 中未解析到项目")
    render_bodies(projects)
    return projects


SITE = "https://mjyanna.github.io/legal-ai-data/"
TITLE = "legal-ai-data: Legal AI Benchmarks and Datasets"
DESCRIPTION = ("Find legal AI benchmarks and datasets for agents, reasoning, and retrieval. "
               "按任务、语言和年份查找法律智能体评测、法律推理与检索基准、训练数据和法律资源，查看论文、数据样例和评价方式。")
LABELS = ["智能体评测", "法律评测", "训练数据", "资源与技能"]


def seo_tags(projects):
    items = []
    for i, project in enumerate(projects, 1):
        item = {"@type": "ListItem", "position": i, "name": project["name"],
                "description": project["tasks"]}
        if project["links"]:
            item["url"] = project["links"][0][0]
        items.append(item)
    schema = {
        "@context": "https://schema.org", "@type": "CollectionPage",
        "url": SITE, "name": "Legal AI Data", "alternateName": "legal-ai-data", "inLanguage": "zh-CN",
        "description": DESCRIPTION, "image": SITE + "share.png",
        "mainEntity": {"@type": "ItemList", "numberOfItems": len(items),
                       "itemListElement": items},
    }
    # Keep README text from terminating the JSON-LD script element.
    payload = json.dumps(schema, ensure_ascii=False, indent=2).replace("<", r"\u003c")
    title = html.escape(TITLE)
    return f"""<title>{title}</title>
<link rel="canonical" href="{SITE}">
<meta name="description" content="{html.escape(DESCRIPTION)}">
<meta name="keywords" content="Legal AI Data,legal-ai-data,Legal AI Benchmarks,Legal Agent Benchmarks,Legal Datasets,法律人工智能,法律评测,法律数据集,法律智能体">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Legal AI Data">
<meta property="og:locale" content="zh_CN">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{html.escape(DESCRIPTION)}">
<meta property="og:url" content="{SITE}">
<meta property="og:image" content="{SITE}share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Legal AI Data 法律人工智能数据与评测资源库">
<script type="application/ld+json">
{payload}
</script>"""


def static_row(project):
    p = {k: html.escape(v) for k, v in project.items() if isinstance(v, str)}
    record = project["history"]
    year = html.escape(record["date"][:4] or record.get("status") or "—")
    links = "　".join(f'<a href="{html.escape(url)}">{html.escape(label)}</a>'
                     for url, label in project["links"])
    category = LABELS[project["category"] - 1]
    paper = f'<p>{p["paper"]}</p>' if p["paper"] != "-" else ""
    return f"""<details>
<summary class="card">
<span class="name">{p['name']}</span><span class="when">{year}</span>
<span class="desc">{p['tasks']}</span><span class="tag">{category}</span>
<span class="lang">{p['region']}</span><span>＋</span>
</summary>
<article>{paper}<p>{links}</p><p>{p['size']}</p><p>许可　{p['license']}</p>
{project['body'].strip()}
</article>
</details>"""


def build_index(projects):
    docs = ROOT / "docs"
    path = docs / "index.html"
    page = path.read_text()
    ordered = sorted(projects, key=lambda p: p["history"]["date"], reverse=True)
    rows = "\n".join(static_row(p) for p in ordered)
    for section, content in [("SEO", seo_tags(ordered)), ("catalog", rows)]:
        start, end = f"<!-- {section}:start -->", f"<!-- {section}:end -->"
        before, rest = page.split(start)
        _, after = rest.split(end)
        page = before + start + "\n" + content + "\n" + end + after
    page = re.sub(r'<span id="project-total">\d*</span>',
                  f'<span id="project-total">{len(projects)}</span>', page)
    path.write_text(page)
    # Project details open in dialogs, so only the catalog has a standalone URL.
    (docs / "sitemap.xml").write_text(f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>{SITE}</loc></url>
</urlset>
""")


if __name__ == "__main__":
    metadata = json.loads((ROOT / "scripts/pages_metadata.json").read_text())
    projects = build((ROOT / "README.md").read_text(), metadata, additions())
    build_index(projects)
    output = json.dumps(projects, ensure_ascii=False, indent=2)
    (ROOT / "docs/projects.js").write_text("const projects = " + output + ";\n")
    print(f"Generated {len(projects)} projects")
