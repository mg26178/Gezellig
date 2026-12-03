// Gezellig! — moteur de l'application (le contenu de chaque semaine est dans weeks/)
'use strict';
{
/* ====================== Réglages généraux ====================== */
const PASSIONS = {
  velo:{fr:'Cyclisme',nl:'fietsen',pv:'Ik fiets graag.'}, voyages:{fr:'Voyages',nl:'reizen',pv:'Ik reis graag.'},
  geopol:{fr:'Géopolitique',nl:'geopolitiek',pv:'Ik lees graag het nieuws.'}, desserts:{fr:'Desserts',nl:'toetjes',pv:'Ik bak graag taart.'},
  nature:{fr:'Nature',nl:'de natuur',pv:'Ik wandel graag in de natuur.'}, lecture:{fr:'Lecture',nl:'lezen',pv:'Ik lees graag.'},
  creatif:{fr:'Activités créatives',nl:'creatief bezig zijn',pv:'Ik teken graag.'}, cuisine:{fr:'Cuisine (manger !)',nl:'lekker eten',pv:'Ik eet graag lekker.'},
  danse:{fr:'Danse',nl:'dansen',pv:'Ik dans graag.'}, montagne:{fr:'Montagne',nl:'de bergen',pv:'Ik wandel graag in de bergen.'}
};
// Mauvaises réponses plausibles ajoutées aux cartes de chaque famille
const EXTRA = {
  m:['deux · trois · quatre','cinq · six · sept','six · sept · huit · neuf','huit · neuf · dix · onze','2,05 €','2,15 €','5,02 €','12,50 €','quinze · seize · dix-sept'],
  q:['Où habites-tu ?','Comment allez-vous ?','Quel âge as-tu ?','Tu parles anglais ?','Tu viens d\'où ?','C\'est combien ?'],
  s:['Bonne nuit','À bientôt','De rien','Bon voyage !','Bonne soirée !'],
  p:['Je viens de Belgique.','J\'habite aux Pays-Bas.','Je parle un peu anglais.','Je ne sais pas.','Je suis néerlandais(e).','Un café, s\'il vous plaît.'],
  c:[], n:[], v:[]
};
// Itinéraire réel Maastricht → Amsterdam (axe A2 / ligne de train), km approximatifs, page Wikipédia FR
const CITIES = [['Maastricht',0,'Maastricht'],['Sittard',25,'Sittard-Geleen'],['Roermond',50,'Ruremonde'],['Weert',75,'Weert_(Pays-Bas)'],['Eindhoven',100,'Eindhoven'],['Den Bosch',135,'Bois-le-Duc'],['Utrecht',185,'Utrecht'],['Amsterdam',215,'Amsterdam']];
const ROUTE_KM = 215, ROUTE_PTS = 800, NEW_PER_DAY = 9, INTERVALS = [0,1,2,4,7,14];
const PHASES = {
  decouvrir:{t:'Découvrir',c:'Écoute tout le dialogue avec la traduction affichée, puis réécoute les phrases une par une.'},
  repeter:{t:'Répéter',c:'Traductions masquées. Lance le mode répétition et redis chaque phrase pendant le silence. Touche une phrase si tu bloques.'},
  atoi:{t:'À toi',c:'Tu joues un rôle avec tes propres informations, l\'appli joue l\'autre. Dis ta réplique à voix haute, puis vérifie.'},
  bonus:{t:'Dialogue bonus',c:'Nouveau dialogue : écoute-le deux fois sans le texte. Note ce que tu as compris, puis affiche le texte pour vérifier.'},
  libre:{t:'Révision',c:'Écoute, répète ou joue un rôle, comme tu veux.'}
};

/* ====================== État ====================== */
const KEY='gezellig.v1';
const DEF={v:1,setup:false,me:'',partner:'',passions:[],start:'',rate:0.85,frOn:false,apiKey:'',points:0,waffles:0,wDefi:{},wCard:{},log:{},prog:{},cards:{},partnerBilan:null,drafts:{},defiDone:{},session:{},mission:{},cando:{},newDay:{},pause:null,pauseDays:0,lastExport:'',spell:{},spellNew:{},wSpell:{},spellLvl:1};
const fresh=()=>JSON.parse(JSON.stringify(DEF));
let S; try{S=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

/* ====================== Outils ====================== */
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dkey(new Date());
const addDays=(k,n)=>{const d=new Date(k+'T12:00:00');d.setDate(d.getDate()+n);return dkey(d)};
const diffDays=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
const frDate=k=>new Date(k+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nlx=(nl,fr,tag)=>`<${tag||'span'} class="nl" data-fr="${esc(fr)}">${esc(nl)}</${tag||'span'}>`;
const IC={
 spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
 check:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
 home:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11l9-7 9 7v9H3z"/></svg>',
 cards:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="5" width="13" height="15" rx="2"/><path d="M8 3h11v15"/></svg>',
 book:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
 us:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>',
 back:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
 gear:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
 tr:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 3-3 7-6 8M13 21l4-10 4 10M14.5 17h5"/></svg>',
 cal:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
 mic:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'
};
const WAFFLE=s=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1F4E8C"/><circle cx="12" cy="12" r="8.5" fill="none" stroke="#9DB8E0" stroke-width="1"/><path d="M5 9.5h14M4.5 14.5h15M9.5 4.5v15M14.5 4.5v15" stroke="#9DB8E0" stroke-width="1.2"/></svg>`;
const spkBtn=(text,label)=>`<button class="spk" data-action="say" data-t="${esc(text)}" aria-label="${esc(label||'Écouter')}">${IC.spk}</button>`;

/* ====================== Calendrier ====================== */
const nWeeks=()=>WEEKS.filter(Boolean).length;
const maxDay=()=>nWeeks()*7;
const dayRaw=()=>diffDays(S.start||today(),today())+1-(S.pauseDays||0)-(S.pause?diffDays(S.pause.since,today()):0);
const dayNum=()=>Math.min(maxDay(),Math.max(1,dayRaw()));
const weekOf=d=>Math.ceil(d/7), dow=d=>(d-1)%7+1;
const curWeek=()=>weekOf(dayNum());
function ctx(){const p1=PASSIONS[S.passions[0]]||PASSIONS.voyages,p2=PASSIONS[S.passions[1]]||p1;return {p1,p2,pn:S.partner||'ton/ta partenaire',me:S.me}}
const defiOf=d=>WEEKS[weekOf(d)].defis(ctx())[dow(d)-1];
function listenPlan(d){const k=dow(d);if(k<=3)return {w:weekOf(d),di:0,phase:['decouvrir','repeter','atoi'][k-1]};if(k<=6)return {w:weekOf(d),di:1,phase:['decouvrir','repeter','atoi'][k-4]};return {w:weekOf(d),di:2,phase:'bonus'}}
const fill=t=>t.replace(/\{me\}/g,S.me||'…').replace(/\{partner\}/g,S.partner||'…').replace(/\{pv\}/g,ctx().p1.pv);

/* ====================== Cartes ====================== */
function weekCards(w,allPassions){const W=WEEKS[w],out=[],pre=w===1?'':'w'+w+'-';
  W.cards.forEach((c,i)=>out.push({id:w===1?'b'+i:pre+i,nl:c[0],fr:c[1],g:c[2],w,p:false}));
  const ps=allPassions?Object.keys(W.pcards):S.passions;
  ps.forEach(k=>(W.pcards[k]||[]).forEach((c,i)=>out.push({id:pre+k+i,nl:c[0],fr:c[1],w,p:true})));return out}
function deck(){const out=[],seen={};for(let w=1;w<=curWeek();w++){const cs=weekCards(w);const base=cs.filter(c=>!c.p),pc=cs.filter(c=>c.p);let j=0;
  base.forEach((c,i)=>{out.push(c);if(i%4===3&&j<pc.length)out.push(pc[j++])});while(j<pc.length)out.push(pc[j++])}
  return out.filter(c=>{if(seen[c.nl])return false;seen[c.nl]=1;return true})}
const groupOf=c=>c.g||(/^(de|het) /.test(c.nl)?'n':(/[.!?]$/.test(c.nl)?'p':'v'));
const shortFr=f=>f.replace(/\s*\(EN [^)]*\)/,'');
function makeOpts(c){const g=groupOf(c),ans=shortFr(c.fr);let all=[];WEEKS.forEach((W,w)=>{if(W)all=all.concat(weekCards(w,true))});
  let pool=all.filter(x=>groupOf(x)===g).map(x=>shortFr(x.fr)).concat(EXTRA[g]||[]);
  if(pool.length<4)pool=pool.concat(all.map(x=>shortFr(x.fr)));
  pool=[...new Set(pool)].filter(f=>f!==ans);
  pool=shuffle(pool).sort((x,y)=>Math.abs(x.length-ans.length)-Math.abs(y.length-ans.length)).slice(0,6);
  return shuffle(shuffle(pool).slice(0,3).concat([ans]))}
function wordsLearned(){return Object.values(S.cards).filter(c=>c.box>=2).length}
function buildQueue(){const t=today(),D=deck();const due=D.filter(c=>S.cards[c.id]&&S.cards[c.id].due<=t);
  const fresh2=D.filter(c=>!S.cards[c.id]).slice(0,Math.max(0,NEW_PER_DAY-(S.newDay[t]||0)));return due.concat(fresh2).map(c=>c.id)}
function rate(id,g){const t=today();let c=S.cards[id];if(!c){c=S.cards[id]={box:0,due:t};S.newDay[t]=(S.newDay[t]||0)+1}
  if(g===0){c.box=1;c.due=addDays(t,1)}else{c.box=Math.min(5,(c.box||0)+(g===2?2:1));c.due=addDays(t,INTERVALS[c.box])}save()}
const practiceSize=()=>Math.min(10,Object.keys(S.cards).length||10);

/* ====================== Écriture (orthographe) ====================== */
const LV={1:{t:'Facile',d:'Lettres en vrac',w:1},2:{t:'Moyen',d:'Regarde, cache, écris',w:2},3:{t:'Difficile',d:'Dictée',w:3}};
const SPELL_PER_DAY=5;
const UNITS=['sch','ij','ui','oe','eu','ie','ei','ou','au','aa','ee','oo','uu','ch'];
const CONF={ij:'ei',ei:'ij',ui:'ou',ou:'au',au:'ou',aa:'a',ee:'e',oo:'o',uu:'u',ch:'g',g:'ch',d:'t',t:'d',ie:'i',oe:'u',eu:'u',sch:'sh'};
function units(w){const out=[],l=w.toLowerCase();let i=0;while(i<l.length){const u=UNITS.find(x=>l.startsWith(x,i));const n=u?u.length:1;out.push(w.substr(i,n));i+=n}return out}
function spellTarget(c){let t=c.nl.replace(/[!?.]+$/,'').trim(),pre='';const m=t.match(/^(de|het) (.+)$/);if(m){pre=m[1];t=m[2]}
  return /^[a-zA-ZëéèïöüÉ']{2,14}$/.test(t)?{pre,t}:null}
function spellPool(){const ok=deck().filter(c=>spellTarget(c));const seen=ok.filter(c=>S.cards[c.id]);
  return seen.length>=SPELL_PER_DAY?seen:seen.concat(ok.filter(c=>!S.cards[c.id]))}
function buildSpellQueue(){const t=today(),P=spellPool();const due=P.filter(c=>S.spell[c.id]&&S.spell[c.id].due<=t);
  const fresh3=P.filter(c=>!S.spell[c.id]).sort((a,b)=>b.w-a.w).slice(0,Math.max(0,SPELL_PER_DAY-(S.spellNew[t]||0)));return due.concat(fresh3).map(c=>c.id)}
function rateSpell(id,g){const t=today();let c=S.spell[id];if(!c){c=S.spell[id]={box:0,due:t};S.spellNew[t]=(S.spellNew[t]||0)+1}
  if(g===0){c.box=1;c.due=addDays(t,1)}else{c.box=Math.min(5,(c.box||0)+(g===2?2:1));c.due=addDays(t,INTERVALS[c.box])}save()}
function diffMarks(a,b){const n=a.length,m=b.length,eq=(x,y)=>x.toLowerCase()===y.toLowerCase(),dp=Array.from({length:n+1},()=>Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=eq(a[i],b[j])?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  let i=0,j=0;const out=[];while(i<n){if(j<m&&eq(a[i],b[j])){out.push([a[i],1]);i++;j++}else if(j<m&&dp[i][j+1]>=dp[i+1][j]){out.push(['·',0]);j++}else{out.push([a[i],0]);i++}}
  while(j<m){out.push(['·',0]);j++}return out}
function spellHint(typed,exp){const t=typed.toLowerCase().trim(),e=exp.toLowerCase();if(!t)return '';
  const sw=[['ei','ij','« ij » et « ei » se prononcent pareil : il faut retenir lequel s\'écrit.'],['ij','ei','« ij » et « ei » se prononcent pareil : il faut retenir lequel s\'écrit.'],
   ['ou','au','« au » et « ou » se prononcent pareil.'],['au','ou','« au » et « ou » se prononcent pareil.'],['g','ch','« g » et « ch » sonnent presque pareil.'],['ch','g','« g » et « ch » sonnent presque pareil.'],['ou','ui','« ui » est un son à part (huis, uit), différent de « ou ».']];
  for(const [x,y,msg] of sw){if(t.includes(x)&&t.split(x).join(y)===e)return msg}
  if(t.length===e.length){const d=[...e].map((ch,i)=>ch!==t[i]?i:-1).filter(i=>i>=0);if(d.length===1&&e[d[0]]==='d'&&t[d[0]]==='t')return 'On entend « t » mais on écrit « d » : le mot de base s\'écrit avec un d (brood → broodje).'}
  const sh=s=>s.replace(/(aa|ee|oo|uu)/g,m=>m[0]);if(t!==e&&sh(t)===sh(e))return e.length>t.length?'Ici la voyelle longue s\'écrit double (aa, ee, oo, uu).':'Ici la voyelle s\'écrit simple.';
  return ''}
function spInit(){const P=V.sp,c=deck().find(x=>x.id===P.q[P.qi]);clearTimeout(P.tm);P.phase='input';P.typed='';P.placed=[];P.err='';P.newW=0;if(!c)return;
  const T=spellTarget(c),lvl=S.spellLvl||1;P.id=c.id;
  if(lvl===1){const U=units(T.t),cand=U.filter(u=>CONF[u.toLowerCase()]);const extra=cand.length?CONF[cand[Math.floor(Math.random()*cand.length)].toLowerCase()]:'e';P.tiles=shuffle(U.map(u=>u.toLowerCase()).concat([extra]))}
  if(lvl===2){P.show=true;const id=c.id;P.tm=setTimeout(()=>{if(V.sp&&V.sp.id===id&&V.screen==='schrijf'){V.sp.show=false;render();const el=document.getElementById('spin');if(el)el.focus()}},3000)}
  if(lvl===3)setTimeout(()=>{if(V.sp&&V.sp.id===c.id)speak((T.pre?T.pre+' ':'')+T.t)},250)}
function startSpell(practice){let q;if(practice){const ids=Object.keys(S.spell).filter(id=>deck().some(c=>c.id===id&&spellTarget(c)));q=shuffle(ids.length?ids:spellPool().map(c=>c.id)).slice(0,SPELL_PER_DAY)}else q=buildSpellQueue();
  V.sp={q,qi:0,practice:!!practice};if(q.length)spInit()}
function vSchrijf(){if(!V.sp)startSpell(false);const P=V.sp,lvl=S.spellLvl||1;
  const sel=`<div class="chips" role="group" aria-label="Niveau">${[1,2,3].map(k=>`<button class="chip ${lvl===k?'on':''}" data-action="spLvl" data-l="${k}" aria-pressed="${lvl===k}" style="display:inline-flex;align-items:center;gap:6px">${LV[k].t} ${'<span style="display:inline-flex;gap:1px">'+WAFFLE(14).repeat(k)+'</span>'}</button>`).join('')}</div>
   <p class="tiny mut" style="margin:0">${esc(LV[lvl].d)} · ${LV[lvl].w} schtroumphwafel${LV[lvl].w>1?'s':''} par mot réussi (une seule fois par mot et par niveau)</p>`;
  if(P.qi>=P.q.length)return topbar('Écrire',!!V.screen)+`<main><div class="card flash"><p class="big">Klaar!</p><p class="mut" style="margin:0">${P.practice?'Entraînement terminé.':'Écriture du jour terminée.'}</p>
   <p class="row" style="margin:0;color:#1F4E8C;font-weight:700">${WAFFLE(22)} ${S.waffles||0} schtroumphwafels</p>
   <button class="btn" data-action="spPractice">S'entraîner encore (${SPELL_PER_DAY} mots)</button><button class="btn ghost" data-action="tab" data-t="home">Retour à Vandaag</button></div></main>`;
  const c=deck().find(x=>x.id===P.q[P.qi]);if(!c){P.qi++;if(P.qi<P.q.length)spInit();return vSchrijf()}
  const T=spellTarget(c),full=(T.pre?T.pre+' ':'')+T.t,pre=T.pre?`<span class="mut" style="font-size:20px;font-weight:700;margin-right:6px">${esc(T.pre)}</span>`:'';
  const head=`<div class="row" style="justify-content:space-between"><p class="small mut" style="margin:0">${P.qi+1} / ${P.q.length}${P.practice?' · entraînement':''}</p><span class="row small" style="color:#1F4E8C;font-weight:700;gap:6px">${WAFFLE(18)} ${S.waffles||0}</span></div><div class="bar"><div style="width:${Math.round(P.qi/P.q.length*100)}%"></div></div>`;
  const input=`<label class="f" for="spin">Écris le mot${T.pre?' (sans « '+esc(T.pre)+' »)':''}</label><div class="row">${pre}<input type="text" id="spin" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" style="font-size:20px;font-weight:700"></div>
   ${P.err?`<p class="err">${esc(P.err)}</p>`:''}<button class="btn wide" style="margin-top:10px" data-action="spCheck">Vérifier</button>`;
  let work;
  if(P.phase==='input'){
    if(lvl===1){const U=units(T.t);work=`<p class="ttl" style="font-size:22px;margin:0">${esc(shortFr(c.fr))}</p><p class="small mut" style="margin:0">Touche les tuiles dans l'ordre. Une tuile est en trop.</p>
      <div class="row" style="flex-wrap:wrap;gap:${U.length>8?4:6}px;justify-content:center;min-height:52px">${pre}${U.map((u,i)=>`<span style="display:inline-flex;align-items:flex-end;justify-content:center;min-width:${U.length>8?24:34}px;height:44px;border-bottom:3px solid var(--or2);font-size:22px;font-weight:700">${P.placed[i]!=null?esc(P.tiles[P.placed[i]]):''}</span>`).join('')}</div>
      <div class="chips" style="justify-content:center">${P.tiles.map((u,i)=>`<button class="chip" style="min-width:48px;font-size:20px" data-action="spTile" data-i="${i}" ${P.placed.includes(i)?'disabled style="opacity:.3;min-width:48px;font-size:20px"':''}>${esc(u)}</button>`).join('')}</div>
      <button class="btn line" data-action="spUndo" ${P.placed.length?'':'disabled'}>Effacer la dernière tuile</button>`}
    else if(lvl===2){work=`<p class="ttl" style="font-size:22px;margin:0">${esc(shortFr(c.fr))}</p>`+(P.show?`<div class="flash" style="min-height:120px"><span class="ttl" style="font-size:34px">${esc(full)}</span></div><div class="bar"><div style="width:100%;animation:gzbar 3s linear forwards"></div></div><p class="small mut" style="margin:0;text-align:center">Mémorise le mot : il va disparaître.</p>`
      :`<p class="small mut" style="margin:0">Le mot est caché. Écris-le de mémoire.</p>${input}`)}
    else work=`<div class="flash" style="min-height:110px"><button class="btn" style="min-width:160px" data-action="spSay">${IC.spk.replace('<svg','<svg width="20" height="20"')} Écouter le mot</button><p class="small mut" style="margin:0">Le français s'affichera après ta réponse.</p></div>${input}`}
  else{const mk=diffMarks(P.typed,T.t),h=P.ok?'':spellHint(P.typed,T.t);
    work=`<div class="row" style="flex-wrap:wrap;gap:3px;justify-content:center">${mk.map(([ch,ok])=>`<span style="display:inline-flex;align-items:center;justify-content:center;min-width:${mk.length>10?22:28}px;height:38px;border-radius:8px;font-size:${mk.length>10?17:20}px;font-weight:700;background:${ok?'var(--grL)':'#FCE4E1'};color:${ok?'#24401A':'#7A1C13'}">${esc(ch)}</span>`).join('')}</div>
     <div class="row" style="justify-content:center">${spkBtn(full)}<span class="ttl" style="font-size:26px">${esc(full)}</span></div><p style="margin:0;text-align:center;font-weight:700">${esc(shortFr(c.fr))}</p>
     ${h?`<p class="note" style="margin:0">${esc(h)}</p>`:''}
     <p class="${P.ok?'':'err'}" style="margin:0;font-weight:700;text-align:center">${P.ok?(P.newW?'Goed zo! +'+P.newW+' schtroumphwafel'+(P.newW>1?'s':''):'Goed zo! (déjà gagné à ce niveau pour ce mot)'):'Pas cette fois.'+(P.practice?'':' Le mot revient demain.')}</p>
     <div class="row">${P.ok&&!P.practice?`<button class="btn ghost" style="flex:1;padding:0 8px" data-action="spGrade" data-g="0">À revoir demain</button><button class="btn" style="flex:1;padding:0 8px" data-action="spGrade" data-g="1">Suivant</button><button class="btn" style="flex:1;padding:0 8px;background:var(--gr)" data-action="spGrade" data-g="2">Trop facile</button>`:`<button class="btn wide" data-action="spGrade" data-g="${P.ok?1:0}">Suivant</button>`}</div>`}
  return topbar('Écrire',!!V.screen)+`<main>${sel}${head}<div class="card" style="display:flex;flex-direction:column;gap:12px">${work}</div></main>`}
function spCheck(){const P=V.sp,lvl=S.spellLvl||1,c=deck().find(x=>x.id===P.q[P.qi]),T=spellTarget(c);
  const typed=lvl===1?P.placed.map(i=>P.tiles[i]).join(''):(P.typed||'').trim();if(!typed){P.err='Écris d\'abord le mot.';render();return}
  P.typed=typed;P.ok=typed.toLowerCase()===T.t.toLowerCase();P.phase='done';P.err='';
  const k=c.id+':'+lvl;if(P.ok&&!S.wSpell[k]){S.wSpell[k]=true;P.newW=LV[lvl].w;addWaffle(P.newW)}else save();render()}

/* ====================== Points et séries ====================== */
function dayLog(k){const L=S.log[k]||(S.log[k]={cards:false,ecoute:false,defi:false,schrijf:false});if(k===today()&&!('schrijf'in L))L.schrijf=false;return L}
function markRitual(part){const L=dayLog(today()),d=dayNum(),P=S.prog[d]||(S.prog[d]={date:today()});P[part]=true;
  if(!L[part]){L[part]=true;S.points+=1;toast('+1 point')}save()}
function dayStatus(d){if(S.prog[d])return S.prog[d];const k=addDays(S.start||today(),d-1);return S.log[k]?Object.assign({date:k},S.log[k]):null}
function streak(){let n=0,k=today();const full=x=>S.log[x]&&S.log[x].cards&&S.log[x].ecoute&&S.log[x].defi&&S.log[x].schrijf!==false;if(!full(k))k=addDays(k,-1);while(full(k)){n++;k=addDays(k,-1)}return n}
function addWaffle(n,msg){S.waffles=(S.waffles||0)+n;save();toast(msg||('+'+n+' schtroumphwafel'+(n>1?'s':'')))}
const couplePts=()=>S.points+((S.partnerBilan&&S.partnerBilan.p)||0);
const kmOf=cp=>Math.round(Math.min(ROUTE_PTS,cp)*ROUTE_KM/ROUTE_PTS);

/* ====================== Voix ====================== */
let VOICE=null,PLAY=null;
function pickVoice(){if(!('speechSynthesis'in window))return;const vs=speechSynthesis.getVoices();VOICE=vs.find(v=>/^nl[-_]NL/i.test(v.lang))||vs.find(v=>/^nl/i.test(v.lang))||null}
if('speechSynthesis'in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function speak(text,onend){if(!('speechSynthesis'in window)){toast('Synthèse vocale indisponible');onend&&onend();return}
  const u=new SpeechSynthesisUtterance(text.replace(/…/g,'').replace(/·/g,','));u.lang='nl-NL';if(VOICE)u.voice=VOICE;u.rate=S.rate||0.85;
  u.onend=()=>onend&&onend();u.onerror=()=>onend&&onend();speechSynthesis.speak(u)}
function stopSpeak(){if(PLAY){clearTimeout(PLAY.timer);PLAY=null}if('speechSynthesis'in window)speechSynthesis.cancel()}
const curLines=()=>WEEKS[V.lis.w].dialogs[V.lis.di].lines;
function hl(i){document.querySelectorAll('.lrow[id^=ln]').forEach(el=>el.style.background=el.id==='ln'+i?'var(--orXL)':'')}
function playDialog(mode){const was=PLAY&&PLAY.mode;stopSpeak();hl(-1);if(was===mode){render();return}
  const ls=curLines(),me={mode,timer:null};PLAY=me;let i=0;render();
  const nx=()=>{if(PLAY!==me)return;if(i>=ls.length){PLAY=null;hl(-1);render();return}const t=ls[i][1];hl(i++);
    speak(t,()=>{if(PLAY!==me)return;me.timer=setTimeout(nx,mode==='shadow'?900+t.length*75:250)})};nx()}

/* ====================== Enregistrements (sur le téléphone) ====================== */
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('gezellig',1);r.onupgradeneeded=()=>r.result.createObjectStore('audio');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function audioPut(k,b){const db=await idb();return new Promise(r=>{const tx=db.transaction('audio','readwrite');tx.objectStore('audio').put(b,k);tx.oncomplete=r})}
async function audioGet(k){try{const db=await idb();return await new Promise(r=>{const q=db.transaction('audio').objectStore('audio').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)})}catch(e){return null}}
let REC=null;
async function recStart(key){try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st);const ch=[];
  mr.ondataavailable=e=>ch.push(e.data);mr.onstop=async()=>{st.getTracks().forEach(t=>t.stop());await audioPut(key,new Blob(ch,{type:mr.mimeType||'audio/webm'}));REC=null;render();toast('Enregistrement sauvegardé')};
  mr.start();REC={mr,key};render()}catch(e){toast('Micro indisponible : autorise-le dans Chrome')}}
async function fillAudio(){for(const el of document.querySelectorAll('audio[data-k]')){const b=await audioGet(el.dataset.k);if(b){el.src=URL.createObjectURL(b);el.classList.remove('hide')}}}

/* ====================== Navigation ====================== */
let V={tab:'home',screen:null,q:null,qi:0,opts:null,picked:null,practice:false,newW:false,defiDay:null,fb:null,lt:null,busy:false,quiz:null,imp:null,err:'',lis:null,atoi:null,showText:false,cw:null,lw:null,sw:1,confirmReset:false};
function go(screen){stopSpeak();V.screen=screen;V.fb=null;V.lt=null;V.err='';render();scrollTo(0,0)}
function tab(t){stopSpeak();V.tab=t;V.screen=null;render();scrollTo(0,0)}
let toastT;function toast(m){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');el.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#4A2C1A;color:#fff;padding:10px 16px;border-radius:999px;font-weight:700;z-index:20;pointer-events:none;transition:opacity .3s';document.body.appendChild(el)}el.textContent=m;el.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>el.style.opacity=0,1800)}

/* ====================== Écrans ====================== */
function topbar(title,back){return `<div class="top">${back?`<button class="iconbtn" data-action="back" aria-label="Retour">${IC.back}</button>`:''}<h1>${title}</h1>
  <button class="iconbtn ${S.frOn?'on':''}" data-action="frtoggle" aria-label="Afficher toutes les traductions" aria-pressed="${S.frOn}">${IC.tr}</button>
  ${back?'':`<button class="iconbtn" data-action="go" data-s="settings" aria-label="Réglages">${IC.gear}</button>`}</div>`}

function routeCard(){const cp=couplePts(),km=kmOf(cp),next=CITIES.find(c=>c[1]>km),W=WEEKS[curWeek()];
  const ptsTo=next?Math.max(1,Math.ceil(next[1]*ROUTE_PTS/ROUTE_KM)-cp):0,path='M14 78 C 50 80, 60 50, 95 52 S 140 82, 175 66 S 215 30, 250 40 S 300 62, 326 22';
  return `<div class="route"><p class="tiny mut" style="margin:0;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Semaine ${curWeek()} · ${esc(W.nl)} · Jour ${dow(dayNum())} / 7</p>
  <h2 style="font-size:20px;margin:4px 0 6px">Km ${km} sur ${ROUTE_KM} vers Amsterdam</h2>
  <svg id="rt" viewBox="0 0 340 100" width="100%" role="img" aria-label="Itinéraire Maastricht–Amsterdam : ${km} km sur ${ROUTE_KM}">
  <path id="rtp" d="${path}" fill="none" stroke="#F7C9A8" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>
  <path id="rtd" d="${path}" fill="none" stroke="#E8601C" stroke-width="5" stroke-linecap="round"/>
  ${CITIES.map(c=>`<circle class="city" data-f="${c[1]/ROUTE_KM}" r="6" fill="${km>=c[1]?'#E8601C':'#FFFFFF'}" stroke="#E8601C" stroke-width="3"/>`).join('')}
  <text id="rtn" font-size="12" font-weight="700" fill="#7A5A44" text-anchor="middle">${next?esc(next[0]):''}</text>
  <circle id="me" r="9" fill="#3F6B2A" stroke="#fff" stroke-width="3"/></svg>
  <div class="row tiny mut" style="justify-content:space-between;font-weight:700"><span>Maastricht</span><span>Amsterdam</span></div>
  ${next?`<p class="small mut" style="margin:6px 0 0">Prochaine ville : <b>${esc(next[0])}</b> dans ${next[1]-km} km (≈ ${ptsTo} points à deux)</p>`:'<p class="small" style="margin:6px 0 0"><b>Welkom in Amsterdam! Itinéraire terminé.</b></p>'}
  <details style="margin-top:6px"><summary class="small">Les 8 villes-étapes</summary>
  <table class="tbl small">${CITIES.map(c=>`<tr><td>${km>=c[1]?'✓':''}</td><td><a href="https://fr.wikipedia.org/wiki/${c[2]}" target="_blank" rel="noopener">${esc(c[0])}</a></td><td class="mut" style="text-align:right">${c[1]} km</td></tr>`).join('')}</table>
  <p class="tiny mut">Touchez une ville pour ouvrir sa page Wikipédia. Le trajet suit l'axe réel Maastricht–Amsterdam (autoroute A2 et ligne de train). Chaque point gagné à deux fait avancer d'environ 0,27 km.</p></details></div>`}
function drawRoute(){const p=document.getElementById('rtp');if(!p)return;const L=p.getTotalLength(),km=kmOf(couplePts()),f=km/ROUTE_KM;
  document.querySelectorAll('#rt .city').forEach(c=>{const pt=p.getPointAtLength(L*+c.dataset.f);c.setAttribute('cx',pt.x);c.setAttribute('cy',pt.y)});
  const next=CITIES.find(c=>c[1]>km),tx=document.getElementById('rtn');
  if(next){const pt=p.getPointAtLength(L*next[1]/ROUTE_KM);tx.setAttribute('x',Math.min(310,Math.max(30,pt.x)));tx.setAttribute('y',pt.y>40?pt.y-14:pt.y+24)}
  const pt=p.getPointAtLength(L*f),me=document.getElementById('me');me.setAttribute('cx',pt.x);me.setAttribute('cy',pt.y);
  document.getElementById('rtd').setAttribute('stroke-dasharray',L*f+' '+L)}

function vHome(){const L=dayLog(today()),d=dayNum(),w=curWeek(),df=defiOf(d),pl=listenPlan(d),dl=WEEKS[pl.w].dialogs[pl.di];const n=[L.cards,L.schrijf,L.ecoute,L.defi].filter(Boolean).length;
  const step=(done,title,sub,act,mn)=>`<button class="step ${done?'done':''}" data-action="go" data-s="${act}"><span class="ck">${done?IC.check:''}</span><span style="flex:1"><span class="lbl" style="display:block;font-weight:700">${title}</span><span class="tiny mut">${sub}</span></span><span class="tiny mut">${mn||5} min</span></button>`;
  const q=buildQueue().length,sq=buildSpellQueue().length,sunday=new Date().getDay()===0&&(!S.lastExport||diffDays(S.lastExport,today())>=6);
  return topbar('Hoi '+esc(S.me)+'!')+`<main>
  ${window.top!==window?'<p class="note" style="margin:0">Aperçu : ici, le micro, le partage, l\'export et la correction en ligne sont désactivés. Tout fonctionne une fois l\'appli installée sur ton téléphone.</p>':''}
  ${S.pause?`<div class="note"><b>En pause depuis le ${esc(frDate(S.pause.since))}</b><br> Le compteur de jours est arrêté. <button class="btn small" style="margin-top:8px" data-action="pauseOff">Reprendre le programme</button></div>`:''}
  ${dayRaw()>maxDay()&&!S.pause?`<p class="note" style="margin:0">La semaine ${nWeeks()+1} arrive bientôt. En attendant, tu restes sur le jour ${dow(d)} de la semaine ${w} : révise librement dans le carnet.</p>`:''}
  ${sunday?`<div class="note"><b>C'est dimanche :</b> pense à sauvegarder ta progression. <button class="btn small" style="margin-top:8px" data-action="exportData">Exporter maintenant</button></div>`:''}
  <div class="row" style="flex-wrap:wrap"><span class="pill">${S.points} pts</span><span class="pill" style="background:#E6EEF8;color:#1F4E8C">${WAFFLE(18)} ${S.waffles||0}</span><span class="pill" style="background:var(--orXL);color:var(--orT)">Série : ${streak()} j</span><span class="small mut" style="margin-left:auto">${n}/4 aujourd'hui</span></div>
  ${routeCard()}
  <h2 style="font-size:19px;margin-top:4px">${nlx('Vandaag','Aujourd\'hui')}</h2>
  ${step(L.cards,'Réviser',L.cards&&!q?'Série du jour terminée · révision libre possible':'Cartes du jour : '+q+' à voir','cards')}
  ${step(L.schrijf,'Écrire',L.schrijf&&!sq?'Écriture du jour terminée · entraînement possible':sq+' mots · niveau '+LV[S.spellLvl||1].t.toLowerCase(),'schrijf',3)}
  ${step(L.ecoute,'Écouter · '+PHASES[pl.phase].t,'Dialogue « '+esc(dl.t)+' »','listen')}
  ${step(L.defi,'Produire','Défi du jour','defi')}
  <div class="defi on-dark"><p class="tiny" style="margin:0;text-transform:uppercase;letter-spacing:.06em;font-weight:700;color:#FFE3CF">Défi du jour · ${df.k==='o'?'à l\'oral':'à l\'écrit'}</p>
   <p class="ttl" style="font-size:24px;margin:6px 0">${nlx(df.nl,df.fr)}</p><p style="margin:0 0 14px;line-height:1.45">${esc(df.txt)}</p>
   <button class="btn wide" style="background:#fff;color:var(--or)" data-action="go" data-s="defi">${L.defi?'Revoir le défi':'C\'est parti'}</button></div>
  <div class="card"><h3 style="font-size:17px">Cette semaine</h3>
   <div class="row" style="margin-top:10px;flex-wrap:wrap">
   <button class="btn ${S.session[w]?'ghost':''} small" data-action="openSession" data-w="${w}">${S.session[w]?'Session du soir faite':'Session du soir (30 min à deux)'}</button>
   <button class="btn ghost small" data-action="openMission" data-w="${w}">${S.mission[w]?'Mission accomplie':'Mission réelle'}</button></div></div>
  </main>`}

function startPractice(){const seen=Object.keys(S.cards);V.q=shuffle(seen.length?seen:deck().slice(0,10).map(c=>c.id)).slice(0,10);V.qi=0;V.practice=true;V.opts=null;V.picked=null;render()}
function vCards(){if(!V.q){V.q=buildQueue();V.qi=0;V.practice=false;V.opts=null;V.picked=null}
  const byId={};deck().forEach(c=>byId[c.id]=c);const D=deck();
  if(V.qi>=V.q.length){return topbar('Kaarten',!!V.screen)+`<main><div class="card flash"><p class="big">Klaar!</p><p class="mut" style="margin:0">${V.practice?'Révision libre terminée.':'Série du jour terminée.'}<br>${wordsLearned()} mots solides · ${Object.keys(S.cards).length} vus sur ${D.length}</p>
   <p class="row" style="margin:0;color:#1F4E8C;font-weight:700">${WAFFLE(22)} ${S.waffles||0} schtroumphwafels</p>
   <button class="btn" data-action="practice">Réviser encore (${practiceSize()} cartes)</button>
   <button class="btn ghost" data-action="tab" data-t="home">Retour à Vandaag</button></div>
   <p class="tiny mut" style="text-align:center">Un schtroumphwafel ne se gagne qu'une fois par carte, à la première bonne réponse. La révision libre ne change pas le calendrier des cartes.</p></main>`}
  const c=byId[V.q[V.qi]];if(!c){V.qi++;return vCards()}const st=S.cards[c.id];if(!V.opts)V.opts=makeOpts(c);
  const picked=V.picked,ok=picked!=null&&V.opts[picked]===shortFr(c.fr);
  const opt=(o,i)=>{let s2='';if(picked!=null){if(o===shortFr(c.fr))s2='background:var(--grL);border-color:#3F6B2A;color:#24401A';else if(i===picked)s2='background:#FCE4E1;border-color:#A3261A;color:#7A1C13'}
    return `<button class="chip" style="width:100%;text-align:left;border-radius:14px;${s2}" data-action="pick" data-i="${i}" ${picked!=null?'disabled':''}>${esc(o)}</button>`};
  const hint=c.fr.match(/\((EN [^)]*)\)/);
  return topbar('Kaarten',!!V.screen)+`<main><div class="row" style="justify-content:space-between"><p class="small mut" style="margin:0">${V.qi+1} / ${V.q.length} · ${V.practice?'révision libre':(st?'révision':'nouvelle carte')}</p><span class="row small" style="color:#1F4E8C;font-weight:700;gap:6px">${WAFFLE(18)} ${S.waffles||0}</span></div>
  <div class="bar"><div style="width:${Math.round(V.qi/V.q.length*100)}%"></div></div>
  <div class="card" style="display:flex;flex-direction:column;gap:12px"><div class="row" style="justify-content:center;min-height:90px">${spkBtn(c.nl)}<span class="ttl" style="font-size:28px;text-align:center">${esc(c.nl)}</span></div>
   <p class="small mut" style="margin:0">Que veut dire cette phrase ?</p>${V.opts.map(opt).join('')}
   ${picked==null?`<button class="btn line" data-action="pick" data-i="-1">Je ne sais pas</button>`:(hint?`<p class="note" style="margin:0">Astuce : ${esc(hint[1])}</p>`:'')}</div>
  ${picked!=null?`<p class="${ok?'':'err'}" style="margin:0;font-weight:700;text-align:center">${ok?(V.newW?'Goed zo! +1 schtroumphwafel':'Goed zo! (schtroumphwafel déjà gagnée pour cette carte)'):'Pas cette fois : la bonne réponse est en vert.'+(V.practice?'':' La carte revient demain.')}</p>
   <div class="row">${ok&&!V.practice?`<button class="btn ghost" style="flex:1;padding:0 8px" data-action="grade" data-g="0">À revoir demain</button><button class="btn" style="flex:1;padding:0 8px" data-action="grade" data-g="1">Suivant</button><button class="btn" style="flex:1;padding:0 8px;background:var(--gr)" data-action="grade" data-g="2">Trop facile</button>`:`<button class="btn wide" data-action="grade" data-g="${ok?1:0}">Suivant</button>`}</div>`:`<p class="tiny mut" style="text-align:center">Dis la phrase à voix haute avant de choisir.</p>`}</main>`}

function lineRow(l,i,showFr){return `<div class="lrow" id="ln${i}"><span class="who ${l[0]==='A'?'whoA':'whoB'}">${l[0]}</span><span style="flex:1;font-size:17px;font-weight:600">${nlx(l[1],l[2])}</span>${spkBtn(l[1])}</div>`}
function vListen(){const L=V.lis,W=WEEKS[L.w],dl=W.dialogs[L.di],ph=PHASES[L.phase],ls=dl.lines;
  const playBtns=`<div class="row"><button class="btn ${L.phase==='repeter'?'ghost':''}" style="flex:1" data-action="playall">${PLAY&&PLAY.mode==='all'?'Arrêter':'Tout écouter'}</button><button class="btn ${L.phase==='repeter'?'':'ghost'}" style="flex:1" data-action="shadow">${PLAY&&PLAY.mode==='shadow'?'Arrêter':'Mode répétition'}</button></div>`;
  let body;
  if(L.phase==='atoi'||(L.phase==='libre'&&V.atoi)){const A=V.atoi||(V.atoi={role:'B',i:0,rev:false});
    const rows=ls.map((l,i)=>{if(i>A.i)return '';const mine=l[0]===A.role,t=mine?fill(l[3]||l[1]):l[1];
      if(i===A.i&&mine&&!A.rev)return `<div class="lrow" id="ln${i}"><span class="who ${l[0]==='A'?'whoA':'whoB'}">${l[0]}</span><span class="note" style="flex:1"><b>À toi :</b> ${esc(l[4]||l[2])}${l[3]?'<br><span class="tiny">Avec tes propres informations.</span>':''}</span></div>`;
      return `<div class="lrow" id="ln${i}"><span class="who ${l[0]==='A'?'whoA':'whoB'}">${l[0]}</span><span style="flex:1;font-size:17px;font-weight:600">${nlx(t,l[2])}</span>${spkBtn(t)}</div>`}).join('');
    let ctl;if(A.i>=ls.length)ctl=`<p style="font-weight:700;margin:0">Goed gedaan! Dialogue terminé.</p><button class="btn ghost" data-action="atoiReset">Recommencer</button>`;
    else{const l=ls[A.i];ctl=l[0]!==A.role?`<button class="btn wide" data-action="atoiPlay">Écouter la réplique de ${l[0]}</button>`:(!A.rev?`<button class="btn wide" data-action="atoiRev">J'ai dit ma réplique : vérifier</button>`:`<button class="btn wide" data-action="atoiNext">Suivant</button>`)}
    body=`<div class="card"><p class="small mut" style="margin:0 0 8px">Ton rôle :</p><div class="chips">${['A','B'].map(r=>`<button class="chip ${A.role===r?'on':''}" data-action="atoiRole" data-r="${r}" aria-pressed="${A.role===r}">Rôle ${r}</button>`).join('')}${L.phase==='libre'?'<button class="chip" data-action="atoiOff">Quitter le jeu de rôle</button>':''}</div></div>
     <div class="card">${rows||'<p class="small mut" style="margin:0">Appuie sur le bouton pour commencer.</p>'}</div>${ctl}`}
  else if(L.phase==='bonus'&&!V.showText){body=`<div class="card"><p class="small mut" style="margin:0">${ls.length} répliques · texte masqué</p></div>${playBtns}<button class="btn line wide" data-action="showText">Afficher le texte pour vérifier</button>`}
  else body=`<div class="card ${L.phase==='decouvrir'?'fr-on':''}">${ls.map((l,i)=>lineRow(l,i)).join('')}</div>${playBtns}
    ${L.phase==='libre'?'<button class="btn line wide" data-action="atoiOn">Jouer un rôle (À toi)</button>':''}`;
  const isToday=L.today;
  return topbar('Écoute',true)+`<main><div class="card"><p class="tiny mut" style="margin:0;font-weight:700;text-transform:uppercase;letter-spacing:.06em">Semaine ${L.w} · ${esc(ph.t)}</p><h2 style="font-size:22px;margin-top:4px">${nlx(dl.t,dl.fr)}</h2>
  <p class="small mut" style="margin:6px 0 0">${esc(dl.ctx)}</p><p class="small" style="margin:8px 0 0">${esc(ph.c)}</p></div>${body}
  ${isToday?`<button class="btn wide ${dayLog(today()).ecoute?'ghost':''}" data-action="ecouteDone">${dayLog(today()).ecoute?'Écoute du jour validée':'J\'ai fait l\'écoute du jour'}</button>`:''}</main>`}

function vDefi(){const d=V.defiDay||dayNum(),df=defiOf(d),key='d'+d,done=S.defiDone[key],last=Math.min(maxDay(),curWeek()*7);
  const head=`<div class="row" style="justify-content:space-between"><button class="iconbtn" data-action="defiNav" data-d="-1" aria-label="Défi précédent" ${d<=1?'disabled':''}>${IC.back}</button><span class="small mut" style="font-weight:700">Semaine ${weekOf(d)} · jour ${dow(d)}${d===dayNum()?' (aujourd\'hui)':''}</span><button class="iconbtn" data-action="defiNav" data-d="1" aria-label="Défi suivant" ${d>=last?'disabled':''} style="transform:scaleX(-1)">${IC.back}</button></div>`;
  let body;
  if(df.k==='w'){body=`<label class="f" for="dtxt">Ton texte en néerlandais</label><textarea id="dtxt" data-k="${key}" placeholder="${esc(df.model)}">${esc(S.drafts[key]||'')}</textarea>
   ${V.err?`<p class="err">${esc(V.err)}</p>`:''}
   <div class="row" style="flex-wrap:wrap;margin-top:10px"><button class="btn" data-action="ltcheck" ${V.busy?'disabled':''}>Vérifier (gratuit)</button>
   <button class="btn ghost" data-action="claude" ${V.busy?'disabled':''}>${S.apiKey?'Explique-moi (Claude)':'Copier pour Claude'}</button>
   ${df.share?'<button class="btn line" data-action="shareTxt">Envoyer (Olvid…)</button>':''}</div>
   ${V.busy?'<p class="small mut">Correction en cours…</p>':''}${V.lt||''}${V.fb?'<div class="fb" style="margin-top:10px"></div>':''}`}
  else{const rec=REC&&REC.key===key;body=`<div class="row" style="margin-top:6px"><button class="btn ${rec?'':'ghost'}" style="flex:1" data-action="${rec?'recStop':'recStart'}" data-k="${key}">${IC.mic} ${rec?'Arrêter':'Enregistrer'}</button>${spkBtn(df.model,'Écouter le modèle')}</div>
   <audio controls class="hide" data-k="${key}" style="width:100%;margin-top:10px"></audio>`}
  return topbar('Défi',true)+`<main>${head}<div class="defi on-dark"><p class="ttl" style="font-size:26px;margin:0 0 6px">${nlx(df.nl,df.fr)}</p><p style="margin:0;line-height:1.45">${esc(df.txt)}</p></div>
  <div class="card"><p class="small mut" style="margin:0 0 4px;font-weight:700">Modèle (touche-le pour l'aide)</p><div class="row">${nlx(df.model,'Adapte le modèle à toi : remplace les « … » par tes informations.','p')}${spkBtn(df.model)}</div></div>
  <div class="card">${body}</div>
  <button class="btn wide ${done?'ghost':''}" data-action="defiDone" data-k="${key}" data-d="${d}">${done?'Défi validé':'Valider le défi'}</button>
  <p class="tiny mut">Un texte d'au moins 6 mots vérifié sans faute rapporte 2 schtroumphwafels (une fois par défi). Correction gratuite par <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a> (connexion requise).</p></main>`}

function renderLesson(w){return WEEKS[w].lesson.map(s=>`<div class="card"><h2 style="font-size:20px">${s.hfr?nlx(s.h,s.hfr):esc(s.h)}</h2>
  ${(s.p||[]).map(t=>`<p class="small mut">${esc(t)}</p>`).join('')}
  ${s.pron?s.pron.map(p=>`<div class="lrow"><div style="flex:1"><b style="font-size:18px">${esc(p[0])}</b><div class="small mut">${esc(p[1])}</div><div class="row" style="flex-wrap:wrap;margin-top:6px">${p[2].map(x=>`<button class="chip" data-action="say" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div></div></div>`).join(''):''}
  ${s.table?`<table class="tbl"><tr>${s.table.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${s.table.rows.map(r=>`<tr>${r.map((c,i)=>`<td>${(s.table.say||[]).includes(i)?`<button class="chip" data-action="say" data-t="${esc(c)}">${esc(c)}</button>`:(i===0?`<b>${esc(c)}</b>`:esc(c))}</td>`).join('')}</tr>`).join('')}</table>`:''}
  ${s.phrases?s.phrases.map(p=>`<div class="lrow" style="align-items:center"><span style="flex:1;font-weight:700">${nlx(p[0],p[1])}</span>${spkBtn(p[0])}</div>`).join(''):''}</div>`).join('')}

function vCarnet(){const cw=Math.min(V.cw||curWeek(),curWeek()),W=WEEKS[cw],today0=dayNum();
  const days=[1,2,3,4,5,6,7].map(k=>{const d=(cw-1)*7+k;if(d>today0)return `<div class="lrow" style="opacity:.55"><span style="flex:1">Jour ${k}</span><span class="tiny mut">à venir</span></div>`;
    const st=dayStatus(d)||{},dot=(ok,l)=>`<span class="tiny" style="padding:2px 8px;border-radius:999px;background:${ok?'var(--grL)':'var(--orXL)'};color:${ok?'#24401A':'var(--mut)'}">${ok?'✓ ':''}${l}</span>`,pl=listenPlan(d);
    return `<div class="lrow" style="align-items:center;flex-wrap:wrap"><span style="flex:1;min-width:120px"><b>Jour ${k}</b>${d===today0?' · aujourd\'hui':''}<br><span class="tiny mut">${st.date?esc(frDate(st.date)):''}</span></span>
     <span class="row" style="gap:4px;flex-wrap:wrap">${dot(st.cards,'cartes')}${'schrijf'in st?dot(st.schrijf,'écriture'):''}${dot(st.ecoute,'écoute')}${dot(st.defi||S.defiDone['d'+d],'défi')}</span>
     <span class="row" style="gap:6px;width:100%;margin-top:6px"><button class="btn small ghost" data-action="openDefi" data-d="${d}">Défi</button><button class="btn small line" data-action="openListen" data-w="${pl.w}" data-di="${pl.di}" data-ph="${pl.phase}">Écoute · ${PHASES[pl.phase].t}</button></span></div>`}).join('');
  return topbar('Carnet',!!V.screen)+`<main>
  ${weekChips(cw,'carnetWeek')}
  <div class="card"><p class="tiny mut" style="margin:0;font-weight:700;text-transform:uppercase;letter-spacing:.06em">Semaine ${cw}</p><h2 style="font-size:24px;margin-top:4px">${nlx(W.nl,W.fr)}</h2></div>
  <div class="card"><h3 style="font-size:18px">Les jours</h3>${days}</div>
  <div class="card"><h3 style="font-size:18px">Les dialogues</h3>${W.dialogs.map((dl,i)=>`<div class="lrow" style="align-items:center"><span style="flex:1">${nlx(dl.t,dl.fr)}</span><button class="btn small ghost" data-action="openListen" data-w="${cw}" data-di="${i}" data-ph="libre">Ouvrir</button></div>`).join('')}</div>
  <div class="card"><h3 style="font-size:18px">La leçon</h3><p class="small mut">Prononciation, grammaire, ponts avec l'anglais et « je sais faire » de la semaine ${cw}.</p><button class="btn small ghost" data-action="openLes" data-w="${cw}">Ouvrir dans l'onglet Les</button></div>
  <div class="card"><h3 style="font-size:18px">Session du soir et mission</h3><div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn small ${S.session[cw]?'ghost':''}" data-action="openSession" data-w="${cw}">${S.session[cw]?'Session faite':'Session du soir'}</button><button class="btn small ghost" data-action="openMission" data-w="${cw}">${S.mission[cw]?'Mission accomplie':'Mission réelle'}</button></div></div>
</main>`}
function weekChips(cur,act){return `<div class="chips">${Array.from({length:curWeek()},(_,i)=>i+1).map(w=>`<button class="chip ${w===cur?'on':''}" data-action="${act}" data-w="${w}" aria-pressed="${w===cur}">S${w}</button>`).join('')}</div>`}
function vLes(){const lw=Math.min(V.lw||curWeek(),curWeek()),W=WEEKS[lw];
  return topbar('Les',!!V.screen)+`<main>${curWeek()>1?weekChips(lw,'lesWeek'):''}
  <div class="card"><p class="tiny mut" style="margin:0;font-weight:700;text-transform:uppercase;letter-spacing:.06em">Semaine ${lw}</p><h2 style="font-size:24px;margin-top:4px">${nlx(W.nl,W.fr)}</h2></div>
  ${renderLesson(lw)}
  <div class="card"><h2 style="font-size:20px">Je sais faire</h2>${W.cando.map((c,i)=>`<label class="lrow" style="align-items:center"><input type="checkbox" data-action="cando" data-k="${lw}-${i}" ${S.cando[lw+'-'+i]?'checked':''} style="width:24px;height:24px;flex:none;accent-color:#C2410C"> <span>${esc(c)}</span></label>`).join('')}</div></main>`}

function vUs(){const pb=S.partnerBilan;
  return topbar('Wij',!!V.screen)+`<main>
  <div class="row"><div class="card" style="flex:1"><p class="small mut" style="margin:0">${esc(S.me)}</p><p class="ttl" style="font-size:24px;margin:4px 0 0">${S.points} pts</p><p class="tiny mut" style="margin:2px 0 0">${wordsLearned()} mots · série ${streak()} j</p><p class="row small" style="margin:6px 0 0;gap:6px;color:#1F4E8C;font-weight:700">${WAFFLE(18)} ${S.waffles||0}</p></div>
  <div class="card" style="flex:1"><p class="small mut" style="margin:0">${esc(S.partner||(pb&&pb.n)||'Partenaire')}</p><p class="ttl" style="font-size:24px;margin:4px 0 0">${pb?pb.p+' pts':'—'}</p><p class="tiny mut" style="margin:2px 0 0">${pb?pb.w+' mots · reçu le '+new Date(pb.t).toLocaleDateString('fr-FR'):'Aucun bilan reçu'}</p>${pb?`<p class="row small" style="margin:6px 0 0;gap:6px;color:#1F4E8C;font-weight:700">${WAFFLE(18)} ${pb.g||0}</p>`:''}</div></div>
  ${routeCard()}
  <div class="card"><h3 style="font-size:17px">Partager ma progression</h3><p class="small mut">Envoie ton bilan par Olvid. ${esc(S.partner||'Ton/ta partenaire')} le colle dans son appli pour mettre à jour la carte commune.</p>
   <button class="btn wide" data-action="shareBilan">Envoyer mon bilan</button>
   <label class="f" for="pcode">Coller le bilan reçu</label><textarea id="pcode" style="min-height:80px" placeholder="Colle ici le message reçu (il contient un code GZ1.)"></textarea>
   ${V.err?`<p class="err">${esc(V.err)}</p>`:''}<button class="btn ghost wide" style="margin-top:8px" data-action="importBilan">Mettre à jour</button></div>
  <div class="card"><h3 style="font-size:17px">Capsule temporelle</h3><p class="small mut">Enregistre-toi 1 minute en néerlandais. Tu la réécouteras en semaine 8 et 15 pour entendre tes progrès.</p>
   <button class="btn ${REC&&REC.key==='cap1'?'':'ghost'} wide" data-action="${REC&&REC.key==='cap1'?'recStop':'recStart'}" data-k="cap1">${IC.mic} ${REC&&REC.key==='cap1'?'Arrêter':'Capsule semaine 1'}</button>
   <audio controls class="hide" data-k="cap1" style="width:100%;margin-top:10px"></audio></div></main>`}

function vSession(){const w=V.sw,W=WEEKS[w],SE=W.session,q=V.quiz;let quiz='';
  if(q){if(q.i>=q.ids.length){quiz=`<p class="ttl" style="font-size:20px">Résultat : ${esc(S.me)} ${q.a} — ${esc(S.partner||'Partenaire')} ${q.b}</p><button class="btn ghost" data-action="quizStart">Rejouer</button>`}
   else{const c=weekCards(w).find(x=>x.id===q.ids[q.i]);quiz=`<p class="small mut" style="margin:0">Question ${q.i+1}/${q.ids.length} · Qui le dit en premier en néerlandais ?</p><p class="ttl" style="font-size:22px;margin:8px 0">${esc(shortFr(c.fr))}</p>
    ${q.rev?`<div class="row">${spkBtn(c.nl)}<b style="font-size:20px">${esc(c.nl)}</b></div><div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn small" data-action="quizPt" data-w="a">${esc(S.me)} +1</button><button class="btn small" data-action="quizPt" data-w="b">${esc(S.partner||'Partenaire')} +1</button><button class="btn line small" data-action="quizPt" data-w="">Personne</button></div>`:`<button class="btn line" data-action="quizRev">Voir la réponse</button>`}`}}
  else quiz='<button class="btn" data-action="quizStart">Lancer le quiz (10 questions)</button>';
  return topbar('Session du soir · S'+w,true)+`<main><div class="card"><p class="small mut" style="margin:0">30 minutes, à deux, toujours le même déroulé.</p></div>
  <div class="card"><h3 style="font-size:18px">1. ${nlx('Opwarmen','Échauffement')} · 5 min</h3><p class="small mut">Quiz éclair : le français s'affiche, le premier qui dit la phrase en néerlandais marque le point.</p>${quiz}</div>
  <div class="card"><h3 style="font-size:18px">2. ${nlx('Nieuw','Nouveau')} · 10 min</h3><p class="small mut">${esc(SE.nieuw)}</p><button class="btn ghost" data-action="openLes" data-w="${w}">Ouvrir la leçon</button></div>
  <div class="card"><h3 style="font-size:18px">3. ${nlx('Spelen','Jouer')} · 10 min</h3><p class="small mut">${esc(SE.play)}</p>
   ${SE.menu?`<table class="tbl" style="margin-bottom:10px"><tr><th>${nlx('De kaart','La carte')}</th><th style="text-align:right">Prix</th></tr>${SE.menu.map(m=>`<tr><td><button class="chip" data-action="say" data-t="${esc(m[0])}">${esc(m[0])}</button></td><td style="text-align:right;white-space:nowrap">${esc(m[1])}</td></tr>`).join('')}</table>`:''}
   ${V.imp!=null&&SE.imprevu[V.imp]?`<div class="note"><b>${esc(SE.imprevu[V.imp][0])}</b><br><span class="row" style="margin-top:6px">${nlx(SE.imprevu[V.imp][1],'Réponse possible')}${spkBtn(SE.imprevu[V.imp][1])}</span></div>`:''}
   <button class="btn" style="margin-top:10px" data-action="imprevu">Tirer une carte imprévu</button></div>
  <div class="card"><h3 style="font-size:18px">4. ${nlx('Afsluiten','Conclure')} · 5 min</h3><p class="small mut">Cochez vos « je sais faire » dans l'onglet Les, puis choisissez quand faire la mission réelle.</p>
   <button class="btn wide ${S.session[w]?'ghost':''}" data-action="sessionDone">${S.session[w]?'Session validée (+3)':'Valider la session (+3 points)'}</button></div></main>`}

function vMission(){const w=V.sw,M=WEEKS[w].mission;return topbar('Mission réelle · S'+w,true)+`<main><div class="defi on-dark"><p class="ttl" style="font-size:24px;margin:0 0 6px">${nlx(M.nl,M.fr)}</p>
  <p style="margin:0;line-height:1.45">${esc(fill(M.txt))}</p></div>
  <div class="card"><p class="small mut" style="margin:0 0 6px">Exemple</p><div class="row">${nlx(M.ex,M.exfr,'p')}${spkBtn(M.ex)}</div></div>
  <button class="btn wide ${S.mission[w]?'ghost':''}" data-action="missionDone">${S.mission[w]?'Mission accomplie (+5)':'Mission accomplie (+5 points)'}</button></main>`}

function passionChips(){return `<div class="chips">${Object.entries(PASSIONS).map(([k,p])=>`<button class="chip ${S.passions.includes(k)?'on':''}" data-action="passion" data-p="${k}" aria-pressed="${S.passions.includes(k)}">${esc(p.fr)}</button>`).join('')}</div>`}
function vSetup(){return `<main style="padding-top:28px"><h1 style="font-size:34px">${nlx('Welkom!','Bienvenue !')}</h1>
  <p class="mut">Trois questions et c'est parti. Tout reste sur ce téléphone.</p>
  <div class="card"><label class="f" for="sme">Comment veux-tu être appelé(e) ?</label><input type="text" id="sme" value="${esc(S.me)}" autocomplete="off">
  <label class="f" for="spa">Prénom de ton/ta partenaire d'apprentissage</label><input type="text" id="spa" value="${esc(S.partner)}" autocomplete="off">
  <label class="f" for="sst">Premier jour de la semaine 1</label><input type="date" id="sst" value="${esc(S.start||today())}">
  <p class="f">Tes passions (2 à 4) : elles personnalisent tes mots et tes défis.</p>${passionChips()}
  ${V.err?`<p class="err">${esc(V.err)}</p>`:''}</div>
  <button class="btn wide" data-action="setupDone">Commencer</button></main>`}
function vSettings(){const nlOk=!!VOICE;return topbar('Réglages',true)+`<main>
  <div class="card"><label class="f" for="sme">Ton nom dans l'appli</label><input type="text" id="sme" value="${esc(S.me)}">
  <label class="f" for="spa">Partenaire</label><input type="text" id="spa" value="${esc(S.partner)}">
  <label class="f" for="sst">Premier jour de la semaine 1</label><input type="date" id="sst" value="${esc(S.start)}">
  <p class="f">Passions</p>${passionChips()}<button class="btn wide" style="margin-top:12px" data-action="saveSettings">Enregistrer</button></div>
  <div class="card"><h3 style="font-size:17px">Pause (vacances, fêtes)</h3>${S.pause?`<p class="small">En pause depuis le ${esc(frDate(S.pause.since))} : le compteur de jours est arrêté.</p><button class="btn" data-action="pauseOff">Reprendre le programme</button>`:`<p class="small mut">Le compteur de jours s'arrête pendant la pause : tu reprends au même jour du programme à ton retour. Tu peux toujours réviser pendant la pause.</p><button class="btn ghost" data-action="pauseOn">Mettre en pause</button>`}</div>
  <div class="card"><h3 style="font-size:17px">Voix néerlandaise</h3><p class="small ${nlOk?'mut':'err'}">${nlOk?'Voix trouvée : '+esc(VOICE.name):'Aucune voix néerlandaise détectée. Sur Android : Paramètres › Système › Langues › Synthèse vocale › Moteur Google › Installer les données vocales › Nederlands (Nederland).'}</p>
  <label class="f" for="srate">Vitesse : <span id="ratev">${S.rate}</span></label><input type="range" id="srate" min="0.6" max="1.1" step="0.05" value="${S.rate}" style="width:100%;accent-color:#C2410C">
  <button class="btn ghost" style="margin-top:8px" data-action="say" data-t="Hallo! Goedemorgen. Hoe gaat het met jou?">Tester la voix</button></div>
  <div class="card"><h3 style="font-size:17px">Correction par Claude (facultatif)</h3><p class="small mut">Colle ta clé API Anthropic : elle reste uniquement sur ce téléphone. Sans clé, le bouton copie ton texte pour le coller dans l'appli Claude.</p>
  <input type="password" id="skey" value="${esc(S.apiKey)}" placeholder="sk-ant-…" autocomplete="off"><button class="btn ghost" style="margin-top:8px" data-action="saveKey">Enregistrer la clé</button></div>
  <div class="card"><h3 style="font-size:17px">Sauvegarde</h3><p class="small mut">Garde une copie de ta progression (les enregistrements audio n'y sont pas inclus).${S.lastExport?' Dernier export : '+esc(frDate(S.lastExport))+'.':''}</p>
  <div class="row" style="flex-wrap:wrap"><button class="btn ghost" data-action="exportData">Exporter</button><label class="btn line" style="display:inline-flex;align-items:center">Importer<input type="file" id="ifile" accept="application/json" class="hide"></label></div></div>
  <div class="card"><h3 style="font-size:17px">Repartir de zéro</h3><p class="small mut">Efface tes points, schtroumphwafels, cartes, défis, enregistrements et le bilan reçu. Ton nom, tes passions, ta date de départ et ta clé restent.</p>
  ${V.confirmReset?`<p class="err" style="font-weight:700">Sûr(e) ? C'est définitif.</p><div class="row"><button class="btn" style="background:#A3261A" data-action="resetDo">Oui, tout effacer</button><button class="btn ghost" data-action="resetCancel">Annuler</button></div>`:`<button class="btn line" data-action="resetAsk">Réinitialiser ma progression</button>`}</div>
  ${window.__install?'<button class="btn wide" data-action="install">Installer l\'appli sur l\'écran d\'accueil</button>':''}
  <p class="tiny mut">Gezellig! · ${nWeeks()} semaine(s) disponibles · version 4.4</p></main>`}

function nav(){const t=(k,ic,l)=>`<button class="${V.tab===k&&!V.screen?'act':''}" data-action="tab" data-t="${k}" ${V.tab===k&&!V.screen?'aria-current="page"':''}>${ic}${l}</button>`;
  return `<nav class="tabs">${t('home',IC.home,'Vandaag')}${t('cards',IC.cards,'Kaarten')}${t('les',IC.book,'Les')}${t('carnet',IC.cal,'Carnet')}${t('us',IC.us,'Wij')}</nav>`}

const app=document.getElementById('app');
function render(){document.body.classList.toggle('fr-on',!!S.frOn);let h;
  if(!nWeeks())h='<main><p>Contenu introuvable : vérifie que le dossier « weeks » est bien en ligne.</p></main>';
  else if(!S.setup)h=vSetup();
  else if(V.screen)h=({schrijf:vSchrijf,cards:vCards,listen:vListen,defi:vDefi,session:vSession,mission:vMission,settings:vSettings})[V.screen]()+nav();
  else h=({home:vHome,cards:vCards,les:vLes,carnet:vCarnet,us:vUs})[V.tab]()+nav();
  app.innerHTML=h;drawRoute();fillAudio();
  const fb=document.querySelector('.fb');if(fb&&V.fb)fb.textContent=V.fb;
  const r=document.getElementById('srate');if(r)r.oninput=()=>{S.rate=+r.value;document.getElementById('ratev').textContent=r.value;save()};
  const f=document.getElementById('ifile');if(f)f.onchange=importData;
  const si=document.getElementById('spin');if(si&&V.sp){si.value=V.sp.typed||'';si.oninput=()=>{V.sp.typed=si.value;if(V.sp.err){V.sp.err=''}};si.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();spCheck()}}}}

/* ====================== Actions ====================== */
function readProfile(){const me=document.getElementById('sme').value.trim(),pa=document.getElementById('spa').value.trim(),st=document.getElementById('sst').value;
  if(!me){V.err='Indique comment tu veux être appelé(e).';return false}if(!S.passions.length){V.err='Choisis au moins une passion.';return false}
  S.me=me;S.partner=pa;S.start=st||today();V.err='';save();return true}
const draftKey=()=>'d'+(V.defiDay||dayNum());
const A={
 tab:d=>{if(d.t==='cards')V.q=null;tab(d.t)},
 go:d=>{if(d.s==='cards')V.q=null;if(d.s==='schrijf')V.sp=null;if(d.s==='defi')V.defiDay=null;if(d.s==='listen'){V.lis=Object.assign(listenPlan(dayNum()),{today:true});V.atoi=null;V.showText=false}go(d.s)},
 back:()=>{V.screen=null;stopSpeak();render()},
 frtoggle:()=>{S.frOn=!S.frOn;save();render()},
 say:d=>{const was=!!PLAY;stopSpeak();if(was)render();speak(d.t)},
 pick:d=>{if(V.picked!=null)return;const c=deck().find(x=>x.id===V.q[V.qi]);V.picked=+d.i<0?-1:+d.i;V.newW=false;
   if(V.picked>=0&&V.opts[V.picked]===shortFr(c.fr)&&!S.wCard[c.id]){S.wCard[c.id]=true;V.newW=true;addWaffle(1)}render()},
 grade:d=>{const id=V.q[V.qi];if(!V.practice)rate(id,+d.g);V.qi++;V.opts=null;V.picked=null;if(V.qi>=V.q.length&&!V.practice)markRitual('cards');render()},
 practice:()=>startPractice(),
 spLvl:d=>{S.spellLvl=+d.l;save();if(V.sp&&V.sp.phase==='input'&&V.sp.qi<V.sp.q.length)spInit();render()},
 spTile:d=>{const P=V.sp,i=+d.i;if(P.placed.includes(i))return;P.placed.push(i);const c=deck().find(x=>x.id===P.q[P.qi]);if(P.placed.length>=units(spellTarget(c).t).length)spCheck();else render()},
 spUndo:()=>{V.sp.placed.pop();render()},
 spCheck:()=>spCheck(),
 spSay:()=>{const c=deck().find(x=>x.id===V.sp.q[V.sp.qi]),T=spellTarget(c);stopSpeak();speak((T.pre?T.pre+' ':'')+T.t)},
 spGrade:d=>{const P=V.sp;if(!P.practice)rateSpell(P.q[P.qi],+d.g);P.qi++;if(P.qi<P.q.length)spInit();else if(!P.practice)markRitual('schrijf');render()},
 spPractice:()=>{startSpell(true);render()},
 playall:()=>playDialog('all'), shadow:()=>playDialog('shadow'),
 showText:()=>{V.showText=true;render()},
 atoiOn:()=>{stopSpeak();V.atoi={role:'B',i:0,rev:false};render()}, atoiOff:()=>{stopSpeak();V.atoi=null;render()},
 atoiRole:d=>{stopSpeak();V.atoi={role:d.r,i:0,rev:false};render()},
 atoiReset:()=>{V.atoi.i=0;V.atoi.rev=false;render()},
 atoiPlay:()=>{const A2=V.atoi,l=curLines()[A2.i];stopSpeak();hl(A2.i);speak(l[1],()=>{if(V.atoi===A2){A2.i++;render()}})},
 atoiRev:()=>{const A2=V.atoi,l=curLines()[A2.i];A2.rev=true;render();speak(fill(l[3]||l[1]))},
 atoiNext:()=>{V.atoi.i++;V.atoi.rev=false;render()},
 ecouteDone:()=>{markRitual('ecoute');render()},
 openListen:d=>{V.lis={w:+d.w,di:+d.di,phase:d.ph,today:false};V.atoi=null;V.showText=false;go('listen')},
 openDefi:d=>{V.defiDay=+d.d;go('defi')},
 openSession:d=>{V.sw=+d.w;V.quiz=null;V.imp=null;go('session')},
 openMission:d=>{V.sw=+d.w;go('mission')},
 carnetWeek:d=>{V.cw=+d.w;render()},
 lesWeek:d=>{V.lw=+d.w;render()},
 openLes:d=>{V.lw=+d.w;tab('les')},
 defiNav:d=>{V.defiDay=Math.min(maxDay(),Math.max(1,(V.defiDay||dayNum())+ +d.d));V.fb=null;V.lt=null;V.err='';render()},
 defiDone:d=>{const day=+d.d,df=defiOf(day);if(df.k==='w'&&!(S.drafts[d.k]||'').trim()){V.err='Écris d\'abord ton texte.';render();return}
   S.defiDone[d.k]=true;if(day===dayNum())markRitual('defi');else{save();toast('Défi validé')}render()},
 ltcheck:async()=>{const t=(S.drafts[draftKey()]||'').trim();if(!t){V.err='Écris d\'abord ton texte.';render();return}
   V.busy=true;V.err='';render();try{const r=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:new URLSearchParams({text:t,language:'nl'})});
   const j=await r.json();const m=j.matches||[],dk=draftKey();if(!m.length&&!S.wDefi[dk]&&t.split(/\s+/).length>=6){S.wDefi[dk]=true;addWaffle(2,'Sans faute : +2 schtroumphwafels')}
   V.lt=m.length?`<div class="note" style="margin-top:10px"><b>${m.length} point(s) à revoir</b>${m.slice(0,8).map(x=>`<div style="margin-top:6px">« ${esc(t.substr(x.offset,x.length))} » → <b>${esc((x.replacements||[]).slice(0,3).map(r=>r.value).join(', ')||'?')}</b><div class="tiny mut">${esc(x.message)}</div></div>`).join('')}</div>`:'<div class="fb" style="margin-top:10px">Aucune faute détectée. Goed zo!</div>'}
   catch(e){V.err='Vérification impossible : es-tu connecté(e) à internet ?'}V.busy=false;render()},
 claude:async()=>{const d=V.defiDay||dayNum(),df=defiOf(d),t=(S.drafts['d'+d]||'').trim();if(!t){V.err='Écris d\'abord ton texte.';render();return}
   const prompt=`Tu es un professeur de néerlandais bienveillant. Ton élève est un adulte francophone débutant (niveau A1, semaine ${weekOf(d)}). Consigne : ${df.txt}\nVoici son texte en néerlandais :\n"""${t}"""\nRéponds en français, en 120 mots maximum, avec ce format :\nVersion corrigée : …\nCorrections : 1 à 3 points expliqués simplement, en citant le mot fautif.\nBravo : un encouragement court et concret.\nSi le texte est déjà correct, dis-le et propose une tournure un peu plus naturelle.`;
   if(!S.apiKey){try{await navigator.clipboard.writeText(prompt);toast('Copié : colle-le dans Claude')}catch(e){}window.open('https://claude.ai/new','_blank');return}
   V.busy=true;V.err='';render();try{const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':S.apiKey,'anthropic-version':'2023-06-01','content-type':'application/json','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-haiku-5-5',max_tokens:600,messages:[{role:'user',content:prompt}]})});
   const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||r.status);V.fb=(j.content||[]).map(c=>c.text||'').join('\n').trim()}
   catch(e){V.err='Correction Claude impossible ('+e.message+'). Vérifie la connexion et la clé dans les réglages.'}V.busy=false;render()},
 shareTxt:()=>{const t=(S.drafts[draftKey()]||'').trim();if(!t){V.err='Écris d\'abord ton message.';render();return}shareText(t)},
 recStart:d=>recStart(d.k), recStop:()=>{if(REC)REC.mr.stop()},
 cando:(d,el)=>{S.cando[d.k]=el.checked;save()},
 quizStart:()=>{V.quiz={ids:shuffle(weekCards(V.sw).filter(c=>!c.p)).slice(0,10).map(c=>c.id),i:0,a:0,b:0,rev:false};render()},
 quizRev:()=>{V.quiz.rev=true;render()},
 quizPt:d=>{if(d.w)V.quiz[d.w]++;V.quiz.i++;V.quiz.rev=false;render()},
 imprevu:()=>{const n0=WEEKS[V.sw].session.imprevu.length;let n;do{n=Math.floor(Math.random()*n0)}while(n===V.imp&&n0>1);V.imp=n;render()},
 sessionDone:()=>{if(!S.session[V.sw]){S.session[V.sw]=true;S.points+=3;save();toast('+3 points')}render()},
 missionDone:()=>{if(!S.mission[V.sw]){S.mission[V.sw]=true;S.points+=5;save();toast('+5 points')}render()},
 passion:d=>{const i=S.passions.indexOf(d.p);if(i>=0)S.passions.splice(i,1);else if(S.passions.length<4)S.passions.push(d.p);else toast('4 passions maximum');
   const keep=['sme','spa','sst'].map(id=>{const e=document.getElementById(id);return e&&e.value});save();render();['sme','spa','sst'].forEach((id,k)=>{const e=document.getElementById(id);if(e&&keep[k]!=null)e.value=keep[k]})},
 setupDone:()=>{if(!readProfile()){render();return}S.setup=true;save();V.tab='home';render()},
 saveSettings:()=>{if(readProfile())toast('Enregistré');render()},
 saveKey:()=>{S.apiKey=document.getElementById('skey').value.trim();save();toast(S.apiKey?'Clé enregistrée':'Clé supprimée')},
 pauseOn:()=>{S.pause={since:today()};save();toast('Programme en pause');render()},
 pauseOff:()=>{if(S.pause){S.pauseDays=(S.pauseDays||0)+diffDays(S.pause.since,today());S.pause=null;save();toast('C\'est reparti !')}render()},
 shareBilan:()=>{const b={n:S.me,p:S.points,g:S.waffles||0,s:streak(),w:wordsLearned(),t:Date.now()};const code='GZ1.'+btoa(unescape(encodeURIComponent(JSON.stringify(b))));
   shareText(`Gezellig! — bilan de ${S.me}\n${b.p} pts · ${b.g} schtroumphwafels · série ${b.s} j · ${b.w} mots\nCode à coller dans l'appli : ${code}`)},
 importBilan:()=>{const v=document.getElementById('pcode').value;const m=v.match(/GZ1\.([A-Za-z0-9+/=]+)/);
   if(!m){V.err='Aucun code GZ1. trouvé dans le texte collé.';render();return}
   try{const b=JSON.parse(decodeURIComponent(escape(atob(m[1]))));if(typeof b.p!=='number')throw 0;S.partnerBilan={n:String(b.n||''),p:Math.max(0,Math.round(b.p)),g:Math.max(0,Math.round(+b.g||0)),s:+b.s||0,w:+b.w||0,t:+b.t||Date.now()};V.err='';save();toast('Carte commune mise à jour')}
   catch(e){V.err='Code illisible : recopie tout le message reçu.'}render()},
 exportData:()=>{S.lastExport=today();save();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='gezellig-sauvegarde-'+today()+'.json';a.click();render()},
 resetAsk:()=>{V.confirmReset=true;render()}, resetCancel:()=>{V.confirmReset=false;render()},
 resetDo:()=>{const keep={};['setup','me','partner','passions','start','rate','frOn','apiKey','spellLvl'].forEach(k=>keep[k]=S[k]);S=Object.assign(fresh(),keep);save();try{indexedDB.deleteDatabase('gezellig')}catch(e){}
   V.confirmReset=false;V.q=null;V.quiz=null;V.tab='home';V.screen=null;toast('Progression remise à zéro');render()},
 install:()=>{const p=window.__install;if(p){p.prompt();window.__install=null;render()}}
};
async function shareText(t){if(navigator.share){try{await navigator.share({text:t});return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(t);toast('Copié : colle-le dans Olvid')}catch(e){toast('Partage indisponible')}}
function importData(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(d.v!==1)throw 0;S=Object.assign(fresh(),d);save();toast('Sauvegarde restaurée');render()}catch(x){toast('Fichier invalide')}};r.readAsText(f)}

document.addEventListener('click',e=>{const t=e.target.closest('[data-action]');
  if(t&&!(t.tagName==='INPUT'&&t.type==='checkbox')){e.preventDefault();A[t.dataset.action]&&A[t.dataset.action](t.dataset,t);return}
  const n=e.target.closest('.nl');if(n&&!S.frOn&&!n.closest('.fr-on'))n.classList.toggle('show')});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('input[type=checkbox][data-action]'))A[t.dataset.action](t.dataset,t)});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='dtxt'){S.drafts[t.dataset.k]=t.value;save()}});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.__install=e});
if('serviceWorker'in navigator&&location.protocol==='https:'&&window.top===window){const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!reloaded){reloaded=true;location.reload()}});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{})}
// Pour les tests
window.__gz={get S(){return S},get V(){return V},deck,makeOpts,shortFr,dayNum};
render();
}
