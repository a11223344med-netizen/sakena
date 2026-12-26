// أدوات مذاكرة مبنية على الاختبار الذاتي والمراجعة المتباعدة
const GAP=[1,3,7,21,45];const plusDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return key(d)};
const P=()=>(S.pro??={cards:[],err:[],rev:{},sum:{},park:[],ex:[],goal:50});
const dueRev=()=>all(new Date()).filter(x=>{const d=S.hist?.[x.id]?.day;return d&&x.left<.1&&(P().rev[x.id]?.due||plusDays0(d,1))<=key()});
const plusDays0=(day,n)=>{const d=new Date(day+'T12:00');d.setDate(d.getDate()+n);return key(d)};
const quiz=()=>[...P().cards,...P().err].filter(c=>(c.due||'')<=key()).sort(()=>Math.random()-.5);
let cur=null,shown=false,five=0,ac=null;
const sel=id=>`<select id="${id}">${SUB.map(s=>`<option>${s}</option>`).join('')}</select>`;
function noise(){if(ac){ac.close();ac=null;return}ac=new AudioContext();const n=ac.sampleRate*4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3}const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=.4;s.buffer=b;s.loop=true;s.connect(g).connect(ac.destination);s.start()}
const week=()=>[...Array((new Date().getDay()+1)%7+1)].reduce((a,_,i)=>a+(S.log[plusDays(-i)]||0),0)/60;
const PT=[['quiz','🧠','اختبرني'],['cards','🃏','أضف سؤال'],['err','📕','دفتر الأخطاء'],['rev','🔁','مراجعات مستحقة'],['park','🅿️','ركن المشتتات'],['ex','📈','درجاتي'],['goal','🎯','هدف الأسبوع'],['find','🔍','دوّر على درس']];
TILES.push(...PT);
function proPage(){const p=P();
 if(page=='quiz'){const q=quiz();cur=q[0];return cur?`<div class="card hero" style="text-align:center"><small style="color:#fff">${esc(cur.s)} · باقي ${q.length}</small><b style="font-size:1.4rem">${esc(cur.q)}</b>${shown?`<p>${esc(cur.a)}</p>`:''}</div>${shown?'<div class="seg"><button data-pr="yes">عرفتها ✅</button><button data-pr="no">لسه ❌</button></div>':'<small>جاوب بصوت عالي الأول</small><button class="p" data-pr="show">وريني الإجابة</button>'}`:'<div class="card">مفيش أسئلة مستحقة. ضيف أسئلة بعد كل درس 👏</div>'}
 if(page=='cards'||page=='err'){const e=page=='err',l=e?p.err:p.cards;return`<div class="card">${sel('ps')}<textarea id="pq" rows="2" style="width:100%" placeholder="${e?'السؤال اللي غلطت فيه':'السؤال'}"></textarea><textarea id="pa" rows="2" style="width:100%" placeholder="${e?'الصح وليه':'الإجابة'}"></textarea><button class="p" data-pr="add">حفظ</button></div>`+l.map((c,i)=>`<div class="row"><span><b>${esc(c.q)}</b><small>${esc(c.s)} · ${esc(c.a)}</small></span><button data-pr="rm" data-i="${i}">حذف</button></div>`).join('')}
 if(page=='rev')return dueRev().map(x=>`<div class="card"><i class="chip" style="--c:${COL[x.s]}">${x.s}</i> <b>${esc(x.n)}</b><small>${esc(p.sum[x.id]||'اقفل الملزمة واسترجع أهم النقط، وحل كام سؤال')}</small><div class="seg"><button data-pr="easy" data-i="${esc(x.id)}">فاكره ✅</button><button data-pr="hard" data-i="${esc(x.id)}">محتاج تاني 🔁</button></div></div>`).join('')||'<div class="card">مفيش مراجعات مستحقة. بتظهر بعد ما تخلص درس بيوم.</div>';
 if(page=='park')return`<div class="card">جالك فكرة وإنت بتذاكر؟ اكتبها هنا وارجع ليها بعدين.<input id="pk" style="width:100%"><button class="p" data-pr="park">اركنها</button></div>`+p.park.map((t,i)=>`<div class="row"><span>${esc(t)}</span><button data-pr="unpark" data-i="${i}">تم</button></div>`).join('');
 if(page=='ex')return`<div class="card">${sel('es')}<input id="en" placeholder="اسم الامتحان"><input id="eg" type="number" placeholder="درجتك من 100"><button class="p" data-pr="exam">سجّل</button></div>`+p.ex.slice().reverse().map(x=>`<div class="card"><b>${esc(x.s)} · ${x.g}%</b><small>${esc(x.n)} · ${x.d}</small><div class="bar" style="background:var(--line)"><i style="width:${x.g}%"></i></div></div>`).join('');
 if(page=='goal'){const w=week();return`<div class="card">${ringS(Math.min(100,w/p.goal*100),hm(w)+' من '+p.goal+' ساعة (من السبت)')}<input id="gl" type="number" value="${p.goal}" style="width:100%"><button class="p" data-pr="goal">غيّر الهدف</button></div>`}
 if(page=='find')return'<input id="fq" placeholder="اكتب اسم الدرس" style="width:100%">'+all(new Date()).filter(open).map(x=>row(x,'باقي '+hm(x.left))).join('');
 return''}
const prevR=draw;
draw=async function(){await prevR();const p=P();
 if(tab=='today'){const r=dueRev().length,q=quiz().length;v.querySelector('header').insertAdjacentHTML('afterend',`<div class="seg"><button data-pr="five">⚡ 5 دقايق بس</button><button data-pr="noise">${ac?'🔇 وقف الصوت':'🎧 صوت تركيز'}</button></div>${r||q?`<div class="seg">${r?`<button class="on" data-u="page" data-t="more" data-k="rev">🔁 راجع ${r} درس</button>`:''}${q?`<button class="on" data-u="page" data-t="more" data-k="quiz">🧠 ${q} سؤال</button>`:''}</div>`:''}`)}
 if(tab=='more'&&PT.some(t=>t[0]==page))v.insertAdjacentHTML('beforeend',proPage());
 const box=document.querySelector('#sh>div');if(pick&&pick!='add'&&box&&!box.querySelector('#sm'))box.insertAdjacentHTML('beforeend',`<small>بعد ما تخلص: اقفل كل حاجة واكتب اللي فاكره في 3 سطور</small><textarea id="sm" rows="3">${esc(p.sum[pick]||'')}</textarea>`)};
document.addEventListener('input',e=>{if(e.target.id=='fq')document.querySelectorAll('button.row[data-id]').forEach(b=>b.hidden=!b.textContent.includes(e.target.value.trim()))});
document.addEventListener('change',e=>{if(e.target.id=='sm'&&pick){P().sum[pick]=e.target.value;save()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-pr]');if(!b)return;const k=b.dataset.pr,i=b.dataset.i,p=P(),val=q=>document.querySelector(q).value.trim(),l=page=='err'?p.err:p.cards;
 if(k=='show')shown=true;
 else if(k=='yes'||k=='no'){cur.n=k=='yes'?(cur.n||0)+1:0;cur.due=plusDays(k=='yes'?GAP[Math.min(cur.n-1,4)]:1);shown=false}
 else if(k=='add'){if(!val('#pq'))return;l.push({s:val('#ps'),q:val('#pq'),a:val('#pa')})}
 else if(k=='rm'){if(!confirm('تحذف؟'))return;l.splice(i,1)}
 else if(k=='easy'||k=='hard'){const n=k=='easy'?(p.rev[i]?.n||0)+1:0;p.rev[i]={n,due:plusDays(GAP[Math.min(n,4)])}}
 else if(k=='park'){if(!val('#pk'))return;p.park.push(val('#pk'))}else if(k=='unpark')p.park.splice(i,1)
 else if(k=='exam'){const g=+val('#eg');if(!(g>=0&&g<=100)||!val('#eg'))return;p.ex.push({s:val('#es'),n:val('#en'),g,d:key()})}
 else if(k=='goal'){const g=+val('#gl');if(g>0)p.goal=g}
 else if(k=='noise')noise();
 else if(k=='five'){tab='focus';page='';fs=today().find(x=>!x.ok)?.s||SUB[0];rest=false;flen=5;tEnd=Date.now()+3e5}
 save();draw()});
