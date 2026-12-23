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


if __name__ == "__main__":
    metadata = json.loads((ROOT / "scripts/pages_metadata.json").read_text())
    projects = build((ROOT / "README.md").read_text(), metadata, additions())
    output = json.dumps(projects, ensure_ascii=False, indent=2)
    (ROOT / "docs/projects.js").write_text("const projects = " + output + ";\n")
    print(f"Generated {len(projects)} projects")
