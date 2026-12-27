// Rendering and behavior. Edit content/ for ordinary content changes.
const content=window.PORTFOLIO_CONTENT;
const projects=content.projects;
function valueAt(obj,key){return key==='.'?obj:key.split('.').reduce((v,k)=>v?.[k],obj);}
function safeURL(url){if(typeof url!=='string'||!url.trim())return '';try{const u=new URL(url,location.href);return ['https:','http:','mailto:','tel:','file:'].includes(u.protocol)&&!/^file:/i.test(url)?url:''}catch{return ''}}
function renderLinks(el,links,placeholders){el.replaceChildren();for(const link of links){const url=safeURL(link.url);if(url){const a=document.createElement('a');a.href=url;
      if(link.detail){
        a.className='contact-row';
        const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
        icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('width','22');icon.setAttribute('height','22');icon.setAttribute('aria-hidden','true');icon.setAttribute('focusable','false');
        const path=document.createElementNS('http://www.w3.org/2000/svg','path');
        if(link.icon==='github'){
          path.setAttribute('fill','currentColor');
          path.setAttribute('d','M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.08 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.15c0 .31.21.68.79.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z');
        }else{
          path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','1.7');path.setAttribute('stroke-linejoin','round');
          path.setAttribute('d','M3 5h18v14H3z M3 5l9 7 9-7');
        }
        icon.append(path);
        a.append(icon,node('span','contact-text',link.label+': '+link.detail));
      }else a.textContent=link.label;
      el.append(a)}else if(placeholders){const span=document.createElement('span');span.textContent=link.label+' · to add';el.append(span)}}}
function applyBindings(el,ctx){
  if(el.nodeType!==1)return;
  const d=el.dataset;
  if(d.repeat!==undefined){const tmpl=el.querySelector(':scope > template');const items=valueAt(ctx,d.repeat)||[];const frag=document.createDocumentFragment();for(const item of items){const copy=tmpl.content.cloneNode(true);for(const child of [...copy.children])applyBindings(child,item);frag.append(copy)}el.replaceChildren(frag);return;}
  if(d.text!==undefined){el.textContent=valueAt(ctx,d.text)??'';return;}
  if(d.rich!==undefined){el.replaceChildren();const parts=String(valueAt(ctx,d.rich)||'').split('**');parts.forEach((part,i)=>{if(i%2){const b=document.createElement('strong');b.textContent=part;el.append(b)}else el.append(document.createTextNode(part))});return;}
  if(d.lines!==undefined||d.headline!==undefined){const lines=d.headline!==undefined?valueAt(ctx,d.headline):String(valueAt(ctx,d.lines)||'').split('\n');el.replaceChildren();(lines||[]).forEach((line,i)=>{if(i)el.append(document.createElement('br'));if(d.headline!==undefined&&i===lines.length-1){const span=document.createElement('span');span.textContent=line;el.append(span)}else el.append(document.createTextNode(line))});return;}
  if(d.symbol!==undefined){const symbol=String(valueAt(ctx,d.symbol)||'');el.textContent=symbol;if(symbol.includes('_θ')){const [a,b]=symbol.split('_θ');el.textContent=a;const sub=document.createElement('sub');sub.style.fontSize='15px';sub.textContent='θ';el.append(sub,document.createTextNode(b))}return;}
  if(d.tags!==undefined){makeTags(valueAt(ctx,d.tags)||[],el);return;}
  if(d.photo!==undefined){
    const photo=valueAt(ctx,d.photo)||{},img=el.querySelector('img'),url=typeof photo.src==='string'&&photo.src.startsWith('data:image/webp;base64,')?photo.src:(typeof photo.src==='string'&&/^assets\/[A-Za-z0-9._-]+$/.test(photo.src)?photo.src:safeURL(photo.src));
    el.hidden=true;
    if(url&&img){img.alt=photo.alt||'';img.addEventListener('load',()=>{el.hidden=false},{once:true});img.addEventListener('error',()=>{el.hidden=true},{once:true});img.src=url;}
    return;
  }
  if(d.externalLink!==undefined){const url=safeURL(valueAt(ctx,d.externalLink));el.hidden=!url;if(url)el.href=url;return;}
  if(d.contacts!==undefined){renderLinks(el,valueAt(ctx,d.contacts)||[],false);if(!el.children.length)el.append(node('p','contact-pending','Contact links are not yet available.'));return;}
  for(const child of [...el.children])if(child.tagName!=='TEMPLATE')applyBindings(child,ctx);
}
document.title=content.profile.pageTitle;document.querySelector('meta[name="description"]').content=content.profile.description;
applyBindings(document.body,content);
// Section registry: existing markup is the renderer for each built-in section.
// The layout list is the only authority for order and visibility.
function configureLayout(){
  const main=document.getElementById('main'),nav=document.getElementById('navlinks');
  const existing=new Map([...main.children].filter(el=>el.id).map(el=>[el.id,el]));
  const facts=main.querySelector('.factbar');
  const ordered=[],links=[];let index=0;
  for(const section of content.layout){
    let el;
    if(section._block==='text'){
      el=node('section','section custom-section');el.id=section.slug;
      const head=node('div','section-head'),heading=node('div','');
      heading.append(node('div','section-id'),node('h2','',section.title||''));
      head.append(heading,node('p','',section.description||''));
      const body=node('div','custom-prose');
      for(const paragraph of section.paragraphs||[]){const p=node('p','');p.dataset.rich='.';applyBindings(p,paragraph);body.append(p);}
      el.append(head,body);
    }else el=existing.get(section._block);
    if(!el)continue;
    ordered.push(el);
    if(section._block==='hero'){
      if(content.hero.showFacts&&content.facts.length)ordered.push(facts);
      if(!content.hero.showVisual){el.querySelector('.visual').hidden=true;el.classList.add('hero-no-visual');}
      continue;
    }
    const kicker=el.querySelector('.section-id');
    if(kicker)kicker.textContent=String(++index).padStart(2,'0')+(section.kicker?' / '+section.kicker:'');
    if(section.navLabel){const a=node('a','',section.navLabel);a.href='#'+el.id;links.push(a);}
  }
  main.replaceChildren(...ordered);nav.replaceChildren(...links);
  const hero=main.querySelector('.hero');
  if(hero){const actions=[...hero.querySelectorAll('.actions a')];[content.hero.primaryAction,content.hero.secondaryAction].forEach((action,i)=>{
    const a=actions[i]; if(!action?.label||!ordered.some(el=>el.id===action.target)){a.hidden=true;return;}
    a.href='#'+action.target;a.textContent=action.label;if(i===0){const arrow=node('span','','↗');arrow.setAttribute('aria-hidden','true');a.append(document.createTextNode(' '),arrow);}
  });if(actions.every(a=>a.hidden))hero.querySelector('.actions').hidden=true;}
  const research=main.querySelector('.research-panel');if(research)research.hidden=content.about.showResearch===false||!(content.about.interests||[]).length;
  const stack=main.querySelector('.stack');if(stack&&!(content.expertise.stack||[]).length){stack.hidden=true;main.querySelector('.stack-title').hidden=true;}
  document.querySelector('.nav-toggle').hidden=!links.length;
}
configureLayout();
const root=document.getElementById('projects'),count=document.getElementById('count'),dialog=document.getElementById('detail');
function node(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n;}
function makeTags(tags,container){container.replaceChildren(...tags.map(t=>node('span','tag',t)));}
// Project selection and details use the original site's components and styles.
function projectLinkURL(url){
  try {const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}
}
let projectOpener=null;
function openProject(p,opener){
  projectOpener=opener||document.activeElement;
  document.getElementById('detailCategory').textContent=[p.category,p.status].filter(Boolean).join(' / ');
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
  if(!evidence.children.length)evidence.append(node('span','','No public source links provided.'));
  document.getElementById('detailEvidence').textContent=p.evidence||'';
  dialog.showModal();dialog.scrollTop=0;dialog.querySelector('.close').focus({preventScroll:true});
}
function matchingProjects(filter){
  if(filter==='favorites')return (content.favoriteIds||[]).map(id=>projects.find(p=>p.id===id)).filter(Boolean);
  return projects.filter(p=>filter==='all'||p.group===filter);
}
let currentFilter='favorites',page=1;
const search=document.getElementById('projectSearch'),pagination=document.getElementById('projectPagination');
function render(filter){
  if(!root)return;
  const query=(search?.value||'').trim().toLowerCase();
  const visible=matchingProjects(filter).filter(p=>!query||[p.title,p.summary,p.category,p.status,...(p.tags||[]),...(p.methods||[])].join(' ').toLowerCase().includes(query));
  const pageSize=filter==='favorites'?Math.max(1,visible.length):content.pageSize;
  const pages=Math.max(1,Math.ceil(visible.length/pageSize));page=Math.min(page,pages);
  root.replaceChildren();
  if(!visible.length)root.append(node('p','empty-projects',filter==='favorites'&&!query?'No favorites selected. Choose All Work to explore projects.':'No projects match this view.'));
  visible.slice((page-1)*pageSize,page*pageSize).forEach(p=>{
    const card=node('button','project');card.type='button';card.setAttribute('aria-label','View details: '+p.title);
    const top=node('div','project-top');top.append(node('span','category',p.category),node('span','',p.status));
    const tags=node('div','tags');makeTags(p.tags||[],tags);
    const foot=node('div','project-foot');foot.append(node('span','',p.role?'Collaborative project':'Technical outline'),node('span','','View details ↗'));
    card.append(top,node('h3','',p.title),node('p','',p.summary),tags,foot);
    card.addEventListener('click',()=>openProject(p,card));root.append(card);
  });
  count.textContent=visible.length+' '+(visible.length===1?'entry':'entries');
  pagination.hidden=pages<=1;document.getElementById('pageInfo').textContent=`Page ${page} of ${pages}`;
  document.getElementById('prevPage').disabled=page<=1;document.getElementById('nextPage').disabled=page>=pages;
}
const filters=[...document.querySelectorAll('#work .filter[data-filter]')];
function selectFilter(filter){currentFilter=filter;page=1;filters.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter===filter)));if(search)search.value='';const wrap=document.getElementById('projectSearchWrap');if(wrap)wrap.hidden=filter==='favorites';render(filter);}
if(root){
  filters.forEach(b=>b.addEventListener('click',()=>selectFilter(b.dataset.filter)));
  search.addEventListener('input',()=>{page=1;render(currentFilter);});
  document.getElementById('prevPage').addEventListener('click',()=>{page--;render(currentFilter);});
  document.getElementById('nextPage').addEventListener('click',()=>{page++;render(currentFilter);});
  selectFilter(content.favoriteIds.length?'favorites':'all');
}
dialog.addEventListener('close',()=>{if(projectOpener?.isConnected)projectOpener.focus({preventScroll:true});});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const toggle=document.querySelector('.nav-toggle'),nav=document.getElementById('navlinks');
function setMenu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');toggle.textContent=open?'Close':'Menu';}
toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);toggle.focus()}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('.nav'))setMenu(false)});
matchMedia('(min-width:761px)').addEventListener('change',()=>setMenu(false));
const navAnchors=[...nav.querySelectorAll('a')];const navSections=navAnchors.map(a=>document.querySelector(a.hash)).filter(Boolean);let ticking=false;
function updateCurrent(){let current=null;const y=document.querySelector('.nav').getBoundingClientRect().height+100;for(const section of navSections){if(section.getBoundingClientRect().top<=y)current=section.id;}if(window.scrollY>0&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)current=navSections.at(-1)?.id||null;for(const a of navAnchors){if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateCurrent)}},{passive:true});window.addEventListener('resize',updateCurrent);window.addEventListener('load',updateCurrent);updateCurrent();
// Illustrative geometry only, not an experimental result.
const svg=document.getElementById('landscape'),ns='http://www.w3.org/2000/svg';
function s(tag,attrs,txt){const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(txt)e.textContent=txt;svg.append(e);return e;}
function z(x,y){return .29*x*x+.19*y*y+.13*Math.sin(2.1*x+.9*y)+.09*Math.cos(2.4*y-x)}
function proj(x,y,h){return [229+44*(x-y),204+22*(x+y)-43*h]}
function poly(points,attrs){s('polyline',{points:points.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' '),fill:'none',...attrs})}
if(svg){
for(let i=0;i<=17;i++){let u=-2.8+i*5.6/17;let a=[],b=[];for(let j=0;j<=42;j++){let v=-2.8+j*5.6/42;a.push(proj(u,v,z(u,v)));b.push(proj(v,u,z(v,u)))}poly(a,{stroke:'#759f9b','stroke-width':.8,opacity:.44});poly(b,{stroke:'#759f9b','stroke-width':.8,opacity:.44})}
const path=[[2.4,-2],[1.6,-1.3],[1,-.9],[.5,-.5],[.15,-.3],[-.2,-.1],[-.3,0]].map(([x,y])=>proj(x,y,z(x,y)+.05));poly(path,{stroke:'#c1f6d5','stroke-width':2.3,'stroke-linecap':'round','stroke-linejoin':'round'});path.forEach((p,i)=>s('circle',{cx:p[0],cy:p[1],r:i===path.length-1?4:2.3,fill:'#c1f6d5'}));const end=path.at(-1);s('line',{x1:end[0],y1:end[1],x2:end[0]+34,y2:end[1]+22,stroke:'#a9e6c5','stroke-width':.8,'stroke-dasharray':'3 3'});s('text',{x:end[0]+39,y:end[1]+27,fill:'#a9e6c5','font-size':10,'font-family':'monospace'},'θ*');s('text',{x:22,y:27,fill:'#8295a4','font-size':10,'font-family':'monospace'},'ℒ(θ)');s('text',{x:407,y:290,fill:'#8295a4','font-size':10,'font-family':'monospace'},'θ₁');s('text',{x:32,y:290,fill:'#8295a4','font-size':10,'font-family':'monospace'},'θ₂');

}
