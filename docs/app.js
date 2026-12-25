const dates = projects.map(p => p.history);
const data = projects.map(p => [p.name, p.region, p.paper, p.sources, p.size, p.tasks, p.field, p.license, p.links, p.body]);
document.getElementById('project-total').textContent = projects.length;
const ids = projects.map((_, i) => i);
const group = i => projects[i].category;
const names=['全部资源','智能体评测','法律评测','训练数据','资源与技能'],colors=[null,['#007865','#def4ed'],['#315fc3','#e7effe'],['#7954b4','#f1eafb'],['#9b5e23','#fff0d9']];
const icon=p=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>';
let category=0;
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const langs=s=>[/Chinese|繁中/.test(s)?'中文':'',/English|英文/.test(s)?'英文':'',/Multilingual|Chinese.*English|繁中、英文/.test(s)?'多语言':''].filter(Boolean);
const slugs=data.map(d=>d[0].toLowerCase().replaceAll('/','').replaceAll(' ','-'));
const more=['','关注任务过程。例如律师模型需要与当事人多轮沟通，主动追问缺失的事实。','按原始任务给定材料和目标。例如根据起诉事实生成诉讼请求，或从候选案例中检索类案。','按训练用途收录。部分项目同时提供测试数据，训练前应核对数据来源和划分。','收录可查询的法律资料和可复用的工作流程。数据更新时间与使用条件以上游说明为准。'];
const yearOf=r=>r.date.slice(0,4)||r.status||'—';
[...new Set(dates.map(yearOf).filter(y=>y!=='—'))].sort((a,b)=>a=='持续更新'?1:b=='持续更新'?-1:b.localeCompare(a)).forEach(y=>yr.add(new Option(y,y)));
// Keep the select elements as the source of options and filter state.
const pickers = [...document.querySelectorAll('.filters select')].map(select => {
  const menu = document.createElement('details');
  menu.className = 'picker';
  menu.setAttribute('name', 'catalog-filter');
  menu.innerHTML = '<summary></summary><div></div>';
  const trigger = menu.firstElementChild, list = menu.lastElementChild;
  const close = () => { menu.open = false; trigger.focus({preventScroll:true}); };
  for (const option of select.options) {
    const button = document.createElement('button');
    button.textContent = option.text;
    button.onclick = () => {
      select.value = option.value;
      close();
      render();
    };
    list.append(button);
  }
  menu.onkeydown = e => {
    if (e.key === 'Escape' && menu.open) return close();
    const step = {ArrowDown:1, ArrowUp:-1, ArrowRight:1, ArrowLeft:-1}[e.key];
    if (!step) return;
    e.preventDefault();
    menu.open = true;
    const buttons = [...list.children], index = buttons.indexOf(e.target);
    buttons[index < 0 ? select.selectedIndex : (index + step + buttons.length) % buttons.length].focus();
  };
  menu.onfocusout = e => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false; };
  select.hidden = true;
  select.after(menu);
  return () => {
    trigger.textContent = select.selectedOptions[0].text;
    trigger.setAttribute('aria-label', select.getAttribute('aria-label') + ' ' + trigger.textContent);
    [...list.children].forEach((b,i) => b.setAttribute('aria-pressed', i === select.selectedIndex));
  };
});
document.addEventListener('pointerdown', e => {
  for (const menu of document.querySelectorAll('.picker[open]')) {
    if (!menu.contains(e.target)) menu.open = false;
  }
});
how.onclick=()=>openPanel('<h2>年份说明</h2><p>发布年份取自项目公告或论文首版记录。缺少这些记录时，采用正式出版、数据上传或版本发布的年份。详情页列出具体日期和来源。</p><p>未核实发布年份的项目以“—”表示。香港法例目录每周更新，首发年份未确认，标为“持续更新”，按发布年份排序时列在末尾。</p><p>选择“最近收录”时，列表显示项目首次在仓库 README 中独立列出的年份。年份筛选仍按发布年份生效。</p>');
function datePanel(i){
  const r = dates[i];
  const link = (text,url) => '<a href="'+url+'">'+escapeText(text)+' ↗</a>';
  const label = r.status ? '更新状态' : r.ref ? '参考日期' : '发布记录';
  return '<div class="timebox"><p><b>'+label+'</b>'+(r.date || yearOf(r))+
    (r.url ? '　'+link(r.kind,r.url) : '')+'</p>'+
    (r.venue ? '<p><b>正式发表</b>'+link(r.venue,r.pub)+'</p>' : '')+
    (r.added ? '<p><b>仓库收录</b>'+link(r.added,r.commit)+'</p>' : '')+
    (r.note ? '<div><small>'+escapeText(r.note)+'</small></div>' : '')+
    (r.other || []).map(x=>'<div>'+link(...x)+'</div>').join('')+'</div>';
}
function jump(k){category=k;q.value=lang.value=yr.value='';render();document.getElementById('catalog').scrollIntoView()}
document.querySelector('.guide').innerHTML=names.slice(1).map((n,j)=>{let k=j+1;return '<button onclick="jump('+k+')" style="--ink:'+colors[k][0]+';--wash:'+colors[k][1]+'"><span><strong>'+['','法律智能体评测','法律评测','法律训练数据','法律资源与技能'][k]+'</strong><small>'+['','多轮交互、工具调用与多智能体协作','法律知识、推理、检索与文书生成','指令微调、法律问答与多轮对话','法律知识库、法例目录与智能体技能'][k]+'</small></span><b>'+ids.filter(i=>group(i)==k).length+'</b></button>'}).join('');
const guide=document.querySelector('.guide'),branches=[1,3,5,7].map(y=>'<path pathLength="1" d="M0 4 C66 4 36 '+y+' 100 '+y+'"/>');
guide.insertAdjacentHTML('afterbegin','<div class="hub">'+projects.length+'<span>个项目</span></div><svg class="tree" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">'+branches.join('')+'</svg>');
const nodes=guide.querySelectorAll('button'),tree=guide.querySelector('svg');
function trace(i){
 if(nodes[i].classList.contains('chosen'))return;
 nodes.forEach((node,j)=>node.classList.toggle('chosen',j===i));
 tree.innerHTML=branches.join('')+branches[i].replace('<path','<path class="lit"');
}
nodes.forEach((node,i)=>{node.onpointerenter=node.onfocus=()=>trace(i)});
trace(0);
document.getElementById('all').onclick=e=>{e.preventDefault();jump(0)};
rules.onclick=e=>{
  e.preventDefault();
  openPanel(`<h2>如何区分两类评测？</h2>
    <p>分类依据是原项目的研究目标与任务设计。两类评测的核心区别在于是否将自主决策与行动作为任务的核心要求。</p>
    <h3>法律智能体评测</h3>
    <p>考察智能体自主完成法律任务的能力，涉及任务规划、工具调用、环境交互、动态决策及多角色协作等。不同项目可根据任务设计，对最终结果、执行过程或两者进行评价。</p>
    <p>代表项目：<a href="#legalagentbench">LegalAgentBench</a>、<a href="#dlawbench">DLawBench</a>、<a href="#harvey-lab">Harvey LAB</a>。</p>
    <h3>法律评测</h3>
    <p>考察模型或系统在特定法律任务上的表现，包括法律知识理解、法律推理、法规与案例检索、案件预测、文书生成等，主要关注任务输出的质量。</p>
    <p>代表项目：<a href="#lawbench">LawBench</a>、<a href="#lexeval">LexEval</a>、<a href="#lecardv2">LeCaRDv2</a>。</p>
    <h3>补充说明</h3>
    <ol>
      <li>多步推理或多轮对话本身不足以构成智能体评测，关键在于任务是否要求自主决策与行动。</li>
      <li>使用智能体完成一般法律评测，不改变原评测的类别。</li>
      <li>兼具两类特征的项目，依据其主要研究目标归类。</li>
    </ol>`);
};
function render(){
  pickers.forEach(sync => sync());
let matches=ids.filter(i=>{let d=data[i],s=(d.slice(0,8).join(' ')+names[group(i)]).toLowerCase();return (!yr.value||yearOf(dates[i])==yr.value)&&(!lang.value||langs(d[1]).includes(lang.value))&&q.value.trim().toLowerCase().split(/\s+/).every(w=>s.includes(w))});
tabs.innerHTML=names.map((n,k)=>'<button class="'+(k==category?'active':'')+'" onclick="category='+k+';render()">'+n+'<b>'+matches.filter(i=>!k||group(i)==k).length+'</b></button>').join('');
matches=matches.filter(i=>!category||group(i)==category);
matches.sort((a,b)=>{
let x=dates[a],y=dates[b],alpha=x.name.localeCompare(y.name,'zh-CN');
if(sortBy.value=='name')return alpha;
if(sortBy.value=='add')return y.added.localeCompare(x.added)||alpha;
if(!x.date||!y.date)return Number(!x.date)-Number(!y.date)||alpha;
return (sortBy.value=='old'?1:-1)*x.date.localeCompare(y.date)||alpha
});
const added=sortBy.value=='add';
count.textContent='共 '+matches.length+' 个项目';note.textContent=more[category];
grid.innerHTML=matches.length?'<div class="headrow"><span>项目名称</span><span>'+(added?'收录年份':'发布年份')+'</span><span>评测任务与数据内容</span><span>资源类型</span><span>语言</span></div>'+matches.map(i=>{let r=dates[i],when=added?(r.added.slice(0,4)||'—'):yearOf(r),d=data[i],k=group(i),ls=langs(d[1]),l=ls.length==3?'中英双语':ls.join(' / ');
return '<button class="card" style="--ink:'+colors[k][0]+'" onclick="showItem('+i+')"><span class="name">'+escapeText(d[0])+'</span><span class="when">'+when+'</span><span class="desc">'+escapeText(d[5])+'</span><span class="tag">'+names[k]+'</span><span class="lang">'+l+'</span>'+icon('M9 5l7 7-7 7')+'</button>'}).join(''):'<button style="padding:30px" onclick="jump(0)">未找到匹配项目，清除筛选</button>'
}
function openPanel(html){detail.innerHTML=html;detail.querySelectorAll('a').forEach(a=>{if(a.hash&&a.getAttribute('href').startsWith('#'))a.onclick=e=>{e.preventDefault();let i=slugs.indexOf(decodeURIComponent(a.hash.slice(1)));if(i>=0)showItem(i)};else{a.target='_blank';a.rel='noopener'}});if(!panel.open)panel.showModal();panel.scrollTop=0}
function regionBadges(value) {
  const [region, language] = value.split(' / ');
  const pin = icon('M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0');
  const translate = icon('M2 5h12 M8 2v3 M12 5Q10 14 3 17 M5 9l6 6 M12 22l5-12 5 12 M14 18h6');
  if (!language) return '<p class="region-badges"><b>地区与语言</b><span>'+pin+value+'</span></p>';
  const place = region === 'Multilingual' ? '' : '<span>'+pin+region+'</span>';
  const text = place ? language : value;
  return '<p class="region-badges"><b>地区与语言</b>'+place+'<span>'+translate+text+'</span></p>';
}
function showItem(i){let d=data[i].map((s,j)=>j<8?escapeText(s):s);openPanel('<h2>'+d[0]+'</h2>'+(d[2]=='-'?'':d[2])+datePanel(i)+'<div class="refs">'+d[8].map(([u,n])=>'<a href="'+u+'">'+escapeText(n)+' ↗</a>').join('')+'</div>'+regionBadges(d[1])+['数据规模或资源类型','任务与内容','领域','许可'].map((n,j)=>'<p><b>'+n+'</b>　'+d[[4,5,6,7][j]]+'</p>').join('')+'<hr>'+d[9])}
intro.onclick=e=>{e.preventDefault();openPanel('<h2>关于 Legal AI Data</h2><p>收录法律智能体评测、一般法律评测、模型训练数据和法律研究资源。点击项目可查阅数据格式、评价方式和上游链接。</p><h3>知识产权与许可</h3><p>本站原创文档与整理内容采用 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 许可。第三方论文、数据集及代码等内容的知识产权归各自权利人所有，使用时请遵循原项目的许可与权利声明。</p><a href="https://github.com/mjyanna/legal-ai-data">项目仓库 ↗</a>')};
panel.onclick=e=>{if(e.clientX<panel.getBoundingClientRect().left)panel.close()};
q.oninput=lang.onchange=yr.onchange=sortBy.onchange=render;document.onkeydown=e=>{if(e.key=='/'&&!panel.open&&document.activeElement!=q){e.preventDefault();q.focus()}};render()

// The public search is separate from the private, editorial review.
const radarButton = document.getElementById('radar');
radarButton.hidden = false;
radarButton.onclick = async () => {
  const since = new Date(Date.now() - 30 * 86400000).toISOString().slice(0,10);
  const queries = ['"Chinese legal" arxiv in:readme', '法律 论文 in:readme',
    '法律 评测 in:name,description,readme', '"Chinese legal" benchmark in:name,description,readme',
    '法律 in:name,description', '"Chinese legal" in:name,description'].map(term =>
    encodeURIComponent(term+' created:>='+since+' fork:false archived:false'));
  const heading = '<h2>项目雷达</h2>';
  openPanel(heading+`<section class="scope scanning">
    <div class="dial"><div class="beam"></div></div>
    <div class="readout"><small>GITHUB　/　30 DAYS</small>
      <div role="status">正在扫描</div>
      <div class="channels"><span>论文线索</span><span>仓库信息</span></div>
    </div>
  </section><div class="radar-results"></div>`);
  const loading = detail.querySelector('.scope');
  const channels = loading.querySelectorAll('.channels span');
  const status = loading.querySelector('[role=status]');
  const hits = new Map();
  const known = new Set(projects.flatMap(p => p.links.map(([url]) =>
    url.toLowerCase().match(/^https?:\/\/github\.com\/([^/]+\/[^/#?]+)/)?.[1])));
  known.add('mjyanna/legal-ai-data');
  const controller = new AbortController();
  const cancel = () => controller.abort();
  panel.addEventListener('close', cancel, {once:true});
  const timer = setTimeout(cancel, 15000);
  const results = await Promise.allSettled(queries.map(async (query,index) => {
    const response = await fetch('https://api.github.com/search/repositories?q='+query+'&sort=stars&per_page=100',
      {signal:controller.signal});
    if (!response.ok) throw Error(response.status);
    const result = await response.json();
    for (const repo of result.items) {
      if (known.has(repo.full_name.toLowerCase())) continue;
      const text = repo.full_name+' '+(repo.description || '');
      if (!/法[律学]|司法|法条|裁判|合同|诉讼|legal|lawbench|juris/i.test(text)) continue;
      repo.benchmark = /评测|测试集|基准|bench|(?<!retri)eval(?:uation)?\b|test set/i.test(text);
      if (!repo.benchmark && !/智能体|模型|数据集|技能|语料|检索|agent|bench|dataset|skill|llm|rag\b|ai\b/i.test(text)) continue;
      if (/awesome|paper[-_ ]?list|论文合集|复现|练习|课程作业/i.test(text)) continue;
      hits.set(repo.id,repo);
    }
    return result.incomplete_results;
  }));
  if (!loading.isConnected || !panel.open) {
    clearTimeout(timer);
    panel.removeEventListener('close', cancel);
    return;
  }
  const partial = r => r.status==='rejected' || r.value;
  const queryError = results.some(partial);
  channels[0].classList.add(results.slice(0,2).some(partial) ? 'partial' : 'done');
  status.textContent = '正在核对论文链接';
  // A README link is a lead, not proof of authorship or peer review.
  const paperPattern = /https?:\/\/(?:arxiv\.org\/(?:abs|pdf)\/\d{4}\.\d{4,5}|aclanthology\.org\/[\w.-]+[\w-]|openreview\.net\/(?:forum|pdf)\?id=[\w-]+|doi\.org\/10\.\d{4,9}\/[\w./-]+)/i;
  const repos = [...hits.values()];
  for (const repo of repos) {
    repo.paper = paperPattern.exec([repo.homepage,repo.description].join(' '))?.[0];
    repo.organization = repo.owner?.type === 'Organization';
  }
  const shortlist = repos.filter(r=>!r.paper).sort((a,b)=>
    Number(b.benchmark)-Number(a.benchmark) ||
    b.stargazers_count-a.stargazers_count).slice(0,12);
  const checks = await Promise.allSettled(shortlist.map(async repo=>{
    const response = await fetch('https://raw.githubusercontent.com/'+repo.full_name+'/HEAD/README.md',
      {signal:controller.signal,credentials:'omit'});
    if (response.status===404) return;
    if (!response.ok) throw Error(response.status);
    const intro = (await response.text()).split(/^##?\s+(?:References|参考文献|Related Work)/im)[0].slice(0,4000);
    repo.paper = paperPattern.exec(intro)?.[0];
  }));
  clearTimeout(timer);
  panel.removeEventListener('close', cancel);
  if (!loading.isConnected || !panel.open) return;
  loading.classList.remove('scanning');
  const incomplete = queryError || checks.some(r=>r.status==='rejected');
  channels[1].classList.add(incomplete ? 'partial' : 'done');
  const byPriority = (a,b)=>Number(b.benchmark)-Number(a.benchmark) || b.created_at.localeCompare(a.created_at);
  const papers = repos.filter(r=>r.paper).sort(byPriority);
  const others = repos.filter(repo => {
    const intro = repo.full_name+' '+(repo.description || '').slice(0,100);
    return !repo.paper && repo.organization &&
      /法[律学]|司法|法条|裁判|合同|诉讼|legal|lawbench|juris/i.test(intro) &&
      /评测|基准|测试集|数据集|技能|语料|检索|bench|(?<!retri)eval\b|dataset|skill|corpus|retrieval/i.test(intro) &&
      !/个人自用|个人的使用|仅供学习|计划推出|personal use/i.test(intro);
  }).sort(byPriority).slice(0,3);
  const items = papers.concat(others).sort((a,b)=>Number(b.benchmark)-Number(a.benchmark));
  status.textContent = incomplete ? '检索未完成' : items.length+' 个候选仓库';
  const output = detail.querySelector('.radar-results');
  output.innerHTML = (incomplete ? '<p>部分查询未完成，可能遇到网络问题或 GitHub 访问限制。请稍后重试。</p>' : '')+
    '<p>优先展示评测基准候选。近 30 天新建的仓库中，找到 '+papers.length+' 条论文线索、'+others.length+' 个组织账号备选。论文链接取自项目主页、简介或部分 README，是否为配套论文仍需核实。</p>'+
    items.map(repo=>'<div class="radar-item"><a target="_blank" rel="noopener" href="https://github.com/'+encodeURI(repo.full_name)+'">'+
      escapeText(repo.full_name)+'</a><p>'+escapeText(repo.description || '')+'</p><small>'+
      (repo.benchmark ? '评测候选　' : '')+(repo.paper ? '<a target="_blank" rel="noopener" href="'+repo.paper+'">论文线索 ↗</a>' : '组织账号 · 未找到论文链接')+
      '　'+escapeText(repo.created_at.slice(0,10))+'　★ '+repo.stargazers_count+'</small></div>').join('');
  // Show the highest-priority results clockwise, in the same order as the list.
  const points = items.slice(0,8);
  if (points.length) {
    const hint = document.createElement('div');
    hint.className = 'point-hint';
    hint.textContent = '点击光点定位前 '+points.length+' 个项目';
    loading.querySelector('.readout').append(hint);
    points.forEach((repo,i) => {
      const dot = document.createElement('button');
      const angle = 2*Math.PI*i/points.length - 1;
      const radius = i%2 ? 24 : 38;
      dot.className = 'blip';
      dot.style.left = 50+radius*Math.cos(angle)+'%';
      dot.style.top = 50+radius*Math.sin(angle)+'%';
      dot.setAttribute('aria-label', repo.full_name);
      dot.onfocus = dot.onmouseenter = () => {hint.textContent=repo.full_name};
      dot.onclick = () => output.querySelectorAll('.radar-item > a')[i].focus();
      loading.querySelector('.dial').append(dot);
    });
  }
};
