// رئيسية هادية، اختيار مصدر المذاكرة، محطات إضافية، وتصفير السبحة
let ch=null;
const stTotal=()=>Math.max(stT()+((G().extra??={})[key()]||0),stN());
function chooser(){let el=document.querySelector('#ch');if(!el){el=document.createElement('div');el.id='ch';document.body.append(el)}el.hidden=!ch;if(!ch){el.innerHTML='';return}
 el.innerHTML=`<div><h2>${esc(ch.s||'مذاكرة حرة')}</h2><small>${esc(ch.n||'')} · هتذاكر منين؟</small>${ch.s?`<button class="p" data-c0="src" data-k="plat">🌐 من المنصة</button><button class="p" data-c0="src" data-k="yt">📺 من يوتيوب</button>`:''}<button data-c0="src" data-k="none">⏱️ تايمر بس (ملزمة أو كتاب)</button><button data-c0="src" data-k="">إلغاء</button></div>`}
const pickCh=(x,m)=>{ch={id:x?.id,s:x?.s,n:x?.n,m};chooser()};
function home(){const p=today(),x=p.find(a=>!a.ok),rest_=p.filter(a=>!a.ok&&a!==x),d=p.filter(a=>a.ok).length,n=stN(),t=stTotal();
 const k=azNow(),az=k&&!(S.azd??={})[key()+k];
 return`<header><h1>أهلاً يا ${esc(S.name)}</h1><small>${DN[new Date().getDay()]} · ${d} من ${p.length} خلصوا · 🔥 ${streak()}</small></header>
 ${az?`<button class="line" data-az="${k}">${AZ[k][3]} وقت ${AZ[k][0]}<span>اقرأ ‹</span></button>`:''}
 <section class="next">${x?`<i class="chip" style="--c:${COL[x.s]}">${x.s}</i><h2>${esc(x.n)}</h2><small>${hm(x.h)}</small><button class="p" data-c0="start" data-k="25">ابدأ</button><div class="seg"><button data-c0="start" data-k="10">10 دقايق بس</button><button data-c0="done" data-k="${esc(x.id)}">خلصته ✓</button></div>`:'<h2>خلصت اللي عليك النهارده 👏</h2><button class="p" data-l="more">هات درس كمان</button>'}</section>
 ${S.quiet?'':`<section><div class="shead"><b>محطات النهارده</b><small>${n} من ${t}</small></div><div class="path">${[...Array(t)].map((_,i)=>`<i class="${i<n?'done':i==n?'now':''}">${i<n?'✓':i+1}</i>`).join('')}</div><div class="seg"><button data-c0="start" data-k="25">محطة 25 د</button><button data-c0="extra">+ محطة</button></div></section>
 ${rest_.length?`<h2>بعد كده</h2>${rest_.map(a=>row(a,hm(a.h))).join('')}`:''}
 <h2>المواد</h2><div class="strip">${SUB.map(s=>`<button class="sub" style="--c:${COL[s]}" data-o="${s}"><b>${ICO[s]||'📘'}</b>${s}</button>`).join('')}</div>
 <div class="quick">${[['pray','🕌','الصلاة'],['azkar','🤲','الأذكار'],['rev','🔁','المراجعة'],['goal','🎯','الهدف']].map(([a,i,l])=>`<button data-u="page" data-t="more" data-k="${a}">${i}<small>${l}</small></button>`).join('')}</div>`}
 <button class="quiet" data-c0="quiet">${S.quiet?'اعرض كل حاجة':'وضع هادي: الدرس اللي عليك بس'}</button>`}
const prevC=draw;
draw=async function(){await prevC();
 if(tab=='today')v.innerHTML=home();
 if(tab=='study'&&sub)v.querySelector('header')?.insertAdjacentHTML('afterend',`<div class="seg"><button class="on" data-c0="subj" data-k="plat">🌐 المنصة</button><button data-c0="subj" data-k="yt">📺 يوتيوب</button><button data-c0="subj" data-k="none">⏱️ ذاكر</button></div>`);
 if(tab=='more'&&['pray','zikr'].includes(page))v.querySelectorAll('[data-w2="zk"],[data-g="zk"]').forEach(b=>{const z=b.dataset.k||b.dataset.i;b.insertAdjacentHTML('afterend',`<button class="reset" data-c0="zr" data-k="${z}">↺ صفّر ${z}</button>`)})};
function go_(src){const c=ch;ch=null;chooser();if(!src)return;
 if(src=='yt'){const id=c.id||'free'+c.s;room={id,s:c.s,n:c.n||'مذاكرة حرة',t:Date.now()};roomDraw();return}
 run={m:c.m,end:Date.now()+c.m*6e4};runDraw();if(src=='plat')openPlat(c.s)}
document.addEventListener('click',e=>{if(e.target.closest('[data-p="end"]')&&room){const n=Math.floor((Date.now()-room.t)/15e5);if(n){G().st[key()]=stN()+n;G().xp+=n*25;save()}}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-c0]');if(!b)return;const{c0,k}=b.dataset,next=today().find(a=>!a.ok);
 if(c0=='start'){pickCh(next,+k);return}
 if(c0=='subj'){const x=next&&next.s==sub?next:all(new Date()).find(a=>a.s==sub&&open(a));ch={id:x?.id,s:sub,n:x?.n,m:25};if(k=='plat'){ch=null;openPlat(sub)}else go_(k);return}
 if(c0=='src'){go_(k);return}
 if(c0=='done'){if(!confirm('خلصت الجزء ده؟'))return;finishIt(k)}
 else if(c0=='extra')(G().extra??={})[key()]=(G().extra[key()]||0)+1;
 else if(c0=='quiet')S.quiet=!S.quiet;
 else if(c0=='zr')S.zk[key()+k]=0;
 save();draw()});
