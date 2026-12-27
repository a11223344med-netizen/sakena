// رحلة اليوم: محطات 25 دقيقة، نقط ومكافآت وشجرة، وأشكال جديدة للعدادات
const G=()=>(S.sp??={st:{},xp:0,why:'',reward:'',every:4});
const stN=()=>G().st[key()]||0, stT=()=>Math.max(1,Math.ceil(today().reduce((a,x)=>a+x.h,0)*60/25));
const RANK=[[0,'🌱 بداية'],[300,'🔥 مجتهد'],[900,'⚡ محارب'],[2000,'💎 أسطورة'],[4000,'👑 بطل الدفعة']];
const CHEER=['عاش يا بطل! أصعب حتة كانت البداية','محطة كمان وراك 👏','إنت بتقرب من حلمك','شوف؟ طلعت أسهل ما كنت فاكر','اشرب مية، وكمّل وإنت فخور بنفسك'];
const DARE=['أول محطة والموبايل في أوضة تانية','حل 5 أسئلة قبل ما تفتح الإجابة','اشرح اللي ذاكرته بصوتك دقيقتين','خلّص محطتين قبل أي سوشيال','ابدأ بأتقل مادة وإنت فايق'];
let run=null;
const tree=m=>m<30?'🌰':m<90?'🌱':m<180?'🌿':m<300?'🌳':'🌸🌳🌸';
function fx(msg){const d=document.createElement('div');d.id='fx';d.innerHTML=[...Array(36)].map((_,i)=>`<i style="left:${Math.random()*100}%;background:${['#eab44c','#2bb3a6','#e06c75','#8a54b8'][i%4]};animation-delay:${Math.random()*.6}s"></i>`).join('')+`<div>${msg}</div>`;document.body.append(d);navigator.vibrate?.([100,60,200]);setTimeout(()=>d.remove(),3200)}
function runDraw(){let el=document.querySelector('#run');if(!el){el=document.createElement('div');el.id='run';document.body.append(el)}el.hidden=!run;if(!run){el.innerHTML='';return}
 const x=today().find(p=>!p.ok);el.innerHTML=`<small>محطة ${stN()+1} من ${stT()}</small><h2>${x?esc(x.s+' · '+x.n):'مذاكرة حرة'}</h2><div class="ring" id="rr"><b id="rc"></b></div><p>${esc(G().why||'ركّز في المحطة دي بس، مش في اليوم كله')}</p><button data-s="quit">خروج</button>`;tick()}
function tick(){if(!run)return;const s=Math.max(0,Math.round((run.end-Date.now())/1000)),c=document.querySelector('#rc');if(c){c.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');document.querySelector('#rr').style.setProperty('--p',100-s/run.m/.6+'%')}
 if(s)return;const g=G(),m=run.m;run=null;addLog(m);g.xp+=m;if(m==25)g.st[key()]=stN()+1;save();runDraw();
 const win=m==25&&g.reward&&stN()%g.every==0;fx(win?'🎁 كسبت مكافأتك: '+esc(g.reward):CHEER[Math.floor(Math.random()*CHEER.length)]+'<br>+'+m+' نقطة');draw()}
setInterval(tick,1000);
const hero=(icon,num,label,sub,p)=>`<div class="lux"><span>${icon}</span><div class="ring" style="--p:${p}%"><b>${num}</b></div><h2>${label}</h2><p>${sub}</p></div>`;
function journey(){const g=G(),n=stN(),t=stT(),min=S.log[key()]||0,y=new Date();y.setDate(y.getDate()-1);const ym=S.log[key(y)]||0,r=RANK.filter(a=>g.xp>=a[0]).pop(),nx=RANK.find(a=>a[0]>g.xp);
 const week=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return`<i class="${S.log[key(d)]?'on':''}">${S.log[key(d)]?'🔥':'·'}<small>${DN[d.getDay()].slice(0,6)}</small></i>`}).join('');
 return`<div class="lux"><h2>🗺️ رحلة النهارده</h2><p>${g.why?'🎯 '+esc(g.why):'<a data-s="why">اكتب إنت بتذاكر ليه 🎯</a>'}</p><div class="path">${[...Array(t)].map((_,i)=>`<i class="${i<n?'done':i==n?'now':''}">${i<n?'✓':(i+1)%g.every==0?'🎁':i+1}</i>`).join('')}</div>
 <button class="p go" data-s="go" data-k="25">▶️ ابدأ المحطة ${n+1} (25 دقيقة بس)</button><button data-s="go" data-k="10">😮‍💨 مليش مزاج: 10 دقايق وخلاص</button></div>
 <div class="g" style="margin-bottom:12px"><div class="card"><span class="big">${tree(min)}</span><small>شجرة النهارده · ${min} د</small></div><div class="card"><span class="big">${r[1].split(' ')[0]}</span><small>${r[1].slice(3)} · ${g.xp} نقطة${nx?' · باقي '+(nx[0]-g.xp):''}</small></div></div>
 <div class="card"><div class="flames">${week}</div><small>${min>ym?'🚀 سبقت امبارح!':'امبارح '+ym+' دقيقة، تعدّيه؟'}</small></div>
 <div class="card">⚔️ <b>تحدي اليوم:</b> ${DARE[new Date().getDate()%DARE.length]}</div><button data-s="reward">🎁 ${g.reward?'مكافأتك: '+esc(g.reward):'حدد مكافأة لنفسك'}</button>`}
const prevS=draw;
draw=async function(){await prevS();const h=v.querySelector('header');
 if(tab=='today'&&h)h.insertAdjacentHTML('afterend',journey());
 if(tab=='more'&&['need','fast','ram'].includes(page)){v.querySelectorAll('.card.hero,header~.card').forEach(c=>{if(!c.querySelector('input'))c.remove()});let out='';
  if(page=='need'){const d=S.exam?Math.max(0,Math.ceil((new Date(S.exam)-Date.now())/DAY)):0,l=all(new Date()).filter(x=>!x.at&&open(x)).reduce((a,x)=>a+x.left,0);out=S.exam?hero('🎓',d,'يوم على الامتحان',d?'محتاج '+hm(l/d)+' في اليوم للقديم':'ربنا يوفقك',Math.max(3,100-d/2)):hero('🎓','؟','حدد يوم امتحانك','من الإعدادات',0)}
  if(page=='fast'){const n=Object.values(H().fast||{}).filter(Boolean).length;out=hero('🌙',n,n==1?'يوم صيام':'أيام صيام','تقبل الله، كل يوم بيقربك من رمضان',Math.min(100,n/10*100))}
  if(page=='ram'){const d=Math.max(0,left(H().ramadan));out=hero('🏮',d,'يوم على رمضان (تقريباً)','جهّز قلبك ومذاكرتك من دلوقتي',Math.max(3,100-d))}
  v.querySelector('header').insertAdjacentHTML('afterend',out)}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b||!b.dataset.s.match(/^(go|quit|why|reward)$/))return;const{s,k}=b.dataset,g=G();
 if(s=='go'){run={m:+k,end:Date.now()+k*6e4};runDraw();return}
 if(s=='quit'){const done=Math.floor((run.m*6e4-(run.end-Date.now()))/6e4);if(done>0)addLog(done);run=null;runDraw()}
 if(s=='why'){const t=prompt('بتذاكر ليه؟ (كلية نفسك فيها، حد عايز تفرّحه…)');if(t)g.why=t}
 if(s=='reward'){const t=prompt('مكافأتك كل 4 محطات إيه؟ (مثلاً: ربع ساعة ماتش)',g.reward);if(t!=null)g.reward=t}
 save();draw()});
