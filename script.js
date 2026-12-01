// Rendering and behavior. Edit content.js for ordinary content changes.
const content=window.PORTFOLIO_CONTENT;
const projects=content.projects;
function valueAt(obj,key){return key==='.'?obj:key.split('.').reduce((v,k)=>v?.[k],obj);}
function safeURL(url){if(typeof url!=='string'||!url.trim())return '';try{const u=new URL(url,location.href);return ['https:','http:','mailto:','file:'].includes(u.protocol)&&!/^file:/i.test(url)?url:''}catch{return ''}}
function renderLinks(el,links,placeholders){el.replaceChildren();for(const link of links){const url=safeURL(link.url);if(url){const a=document.createElement('a');a.href=url;a.textContent=link.label;el.append(a)}else if(placeholders){const span=document.createElement('span');span.textContent=link.label+' · to add';el.append(span)}}}
function applyBindings(el,ctx){
  if(el.nodeType!==1)return;
  const d=el.dataset;
  if(d.repeat!==undefined){const tmpl=el.querySelector(':scope > template');const items=valueAt(ctx,d.repeat)||[];const frag=document.createDocumentFragment();for(const item of items){const copy=tmpl.content.cloneNode(true);for(const child of [...copy.children])applyBindings(child,item);frag.append(copy)}el.replaceChildren(frag);return;}
  if(d.text!==undefined){el.textContent=valueAt(ctx,d.text)??'';return;}
  if(d.rich!==undefined){el.replaceChildren();const parts=String(valueAt(ctx,d.rich)||'').split('**');parts.forEach((part,i)=>{if(i%2){const b=document.createElement('strong');b.textContent=part;el.append(b)}else el.append(document.createTextNode(part))});return;}
  if(d.lines!==undefined||d.headline!==undefined){const lines=d.headline!==undefined?valueAt(ctx,d.headline):String(valueAt(ctx,d.lines)||'').split('\n');el.replaceChildren();(lines||[]).forEach((line,i)=>{if(i)el.append(document.createElement('br'));if(d.headline!==undefined&&i===lines.length-1){const span=document.createElement('span');span.textContent=line;el.append(span)}else el.append(document.createTextNode(line))});return;}
  if(d.symbol!==undefined){const symbol=String(valueAt(ctx,d.symbol)||'');el.textContent=symbol;if(symbol.includes('_θ')){const [a,b]=symbol.split('_θ');el.textContent=a;const sub=document.createElement('sub');sub.style.fontSize='15px';sub.textContent='θ';el.append(sub,document.createTextNode(b))}return;}
  if(d.tags!==undefined){makeTags(valueAt(ctx,d.tags)||[],el);return;}
  if(d.contacts!==undefined){renderLinks(el,valueAt(ctx,d.contacts)||[],true);return;}
  for(const child of [...el.children])if(child.tagName!=='TEMPLATE')applyBindings(child,ctx);
}
document.title=content.profile.pageTitle;document.querySelector('meta[name="description"]').content=content.profile.description;
applyBindings(document.body,content);
const root=document.getElementById('projects'),count=document.getElementById('count'),dialog=document.getElementById('detail');
function node(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n;}
function makeTags(tags,container){container.replaceChildren(...tags.map(t=>node('span','tag',t)));}
// Project selection and details use the original site's components and styles.
function projectLinkURL(url){
  try {const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}
}
function openProject(p){
  document.getElementById('detailCategory').textContent=p.category+' / '+p.status;
  document.getElementById('detailTitle').textContent=p.title;
  document.getElementById('detailSummary').textContent=p.summary;
  document.getElementById('detailMethods').replaceChildren(...(p.methods||[]).map(t=>node('li','',t)));
  makeTags(p.tags||[],document.getElementById('detailTags'));
  document.getElementById('detailRoleSection').hidden=!p.role;
  document.getElementById('detailRole').textContent=p.role||'';
  document.getElementById('detailLimitations').textContent=p.limitations||'Evaluation scope is pending review.';
  const evidence=document.getElementById('detailLinks');evidence.replaceChildren();
  for(const link of p.links||[]){
    const url=projectLinkURL(link.url);if(!url)continue;
    const a=node('a','',link.label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';evidence.append(a);
  }
  if(!evidence.children.length)evidence.append(node('span','',(p.evidenceType==='GitHub'?'GitHub repository':'Google Colab notebook')+' · link to be added'));
  document.getElementById('detailEvidence').textContent=p.evidence||'';
  dialog.showModal();dialog.scrollTop=0;
}
function matchingProjects(filter){
  if(filter==='favorites')return (content.favoriteIds||[]).map(id=>projects.find(p=>p.id===id)).filter(Boolean);
  return projects.filter(p=>filter==='all'||p.group===filter);
}
function render(filter){
  const visible=matchingProjects(filter);root.replaceChildren();
  visible.forEach(p=>{
    const card=node('button','project');card.type='button';
    const top=node('div','project-top');top.append(node('span','category',p.category),node('span','',p.status));
    const tags=node('div','tags');makeTags(p.tags||[],tags);
    const foot=node('div','project-foot');foot.append(node('span','',p.role?'Collaborative project':'Technical outline'),node('span','','View details ↗'));
    card.append(top,node('h3','',p.title),node('p','',p.summary),tags,foot);
    card.addEventListener('click',()=>openProject(p));root.append(card);
  });
  count.textContent=visible.length+' '+(visible.length===1?'entry':'entries');
}
const filters=[...document.querySelectorAll('#work .filter')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(b.dataset.filter)}));render('favorites');
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const toggle=document.querySelector('.nav-toggle'),nav=document.getElementById('navlinks');toggle.addEventListener('click',()=>{const opened=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
// Illustrative geometry only, not an experimental result.
const svg=document.getElementById('landscape'),ns='http://www.w3.org/2000/svg';
function s(tag,attrs,txt){const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(txt)e.textContent=txt;svg.append(e);return e;}
function z(x,y){return .29*x*x+.19*y*y+.13*Math.sin(2.1*x+.9*y)+.09*Math.cos(2.4*y-x)}
function proj(x,y,h){return [229+44*(x-y),204+22*(x+y)-43*h]}
function poly(points,attrs){s('polyline',{points:points.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' '),fill:'none',...attrs})}
for(let i=0;i<=17;i++){let u=-2.8+i*5.6/17;let a=[],b=[];for(let j=0;j<=42;j++){let v=-2.8+j*5.6/42;a.push(proj(u,v,z(u,v)));b.push(proj(v,u,z(v,u)))}poly(a,{stroke:'#759f9b','stroke-width':.8,opacity:.44});poly(b,{stroke:'#759f9b','stroke-width':.8,opacity:.44})}
const path=[[2.4,-2],[1.6,-1.3],[1,-.9],[.5,-.5],[.15,-.3],[-.2,-.1],[-.3,0]].map(([x,y])=>proj(x,y,z(x,y)+.05));poly(path,{stroke:'#c1f6d5','stroke-width':2.3,'stroke-linecap':'round','stroke-linejoin':'round'});path.forEach((p,i)=>s('circle',{cx:p[0],cy:p[1],r:i===path.length-1?4:2.3,fill:'#c1f6d5'}));const end=path.at(-1);s('line',{x1:end[0],y1:end[1],x2:end[0]+34,y2:end[1]+22,stroke:'#a9e6c5','stroke-width':.8,'stroke-dasharray':'3 3'});s('text',{x:end[0]+39,y:end[1]+27,fill:'#a9e6c5','font-size':10,'font-family':'monospace'},'θ*');s('text',{x:22,y:27,fill:'#8295a4','font-size':10,'font-family':'monospace'},'ℒ(θ)');s('text',{x:407,y:290,fill:'#8295a4','font-size':10,'font-family':'monospace'},'θ₁');s('text',{x:32,y:290,fill:'#8295a4','font-size':10,'font-family':'monospace'},'θ₂');
