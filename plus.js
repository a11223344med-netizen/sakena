// مراجعات أحمد طارق اليومية، المنصات، وغرفة المذاكرة بالفيديو والتايمر
const EX=[[23,'مراجعة الجرامر (يوتيوب)'],[24,'ورشة الجرامر (على المنصة)'],[26,'مراجعة الكلمات (يوتيوب)'],[27,'ورشة الكلمات (على المنصة)'],[28,'السكيلز: مراجعة وحل'],[29,'مراجعة القصة (يوتيوب)'],[30,'ورشة المقالي (هدية)']];
{const a1=all;all=u=>S.pub?a1(u):a1(u).concat(EX.map(([d,n])=>{const id='en'+d,h=S.edit[id]||2;return{id,s:'إنجليزي',n,h,at:new Date(2026,11,d).getTime(),left:h-(S.done[id]||0)}}).filter(x=>x.at<=u))}
const LINKS={'عربي':['بسطتهالك','https://bassthalk.com/'],'إنجليزي':['أحمد طارق (عبقري لغة)',''],'رياضة':['JAW Academy','https://jawacademy.net/'],'فيزياء':['محمود مجدي','https://mahmoud-magdy.com/'],'كيمياء':['خالد صقر','']};
const plat=s=>({name:(!S.pub&&LINKS[s]?.[0])||s,url:S.links?.[s]??((!S.pub&&LINKS[s]?.[1])||'')});
function openPlat(s){let u=plat(s).url;if(!u){u=prompt('الصق لينك منصة '+plat(s).name);if(!/^https:\/\//.test(u||''))return;(S.links??={})[s]=u;save()}window.open(u,'_blank')}
let room=null;
const ytid=u=>(u||'').match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/)([\w-]{11})/)?.[1];
const clock=()=>{const s=Math.floor((Date.now()-room.t)/1000);return[s/3600,s/60%60,s%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':')};
function roomDraw(){let el=document.querySelector('#room');if(!el){el=document.createElement('div');el.id='room';document.body.append(el)}el.hidden=!room;if(!room){el.innerHTML='';return}
 const url=(S.vid??={})[room.id]||'',v_=ytid(url);
 el.innerHTML=`<h2>مذاكرة ${esc(room.s)}</h2><small>${esc(room.n)}</small>${v_?`<iframe src="https://www.youtube.com/embed/${v_}" allow="autoplay;encrypted-media;picture-in-picture;fullscreen" allowfullscreen></iframe>`:'<div class="card">الصق لينك فيديو يوتيوب تحت، وهيشتغل هنا</div>'}<b id="rt">${clock()}</b><input id="rv" dir="ltr" placeholder="لينك يوتيوب" value="${esc(url)}"><div class="seg"><button data-p="load">▶️ شغّل الفيديو</button><button data-p="plat" data-s="${esc(room.s)}">🌐 المنصة</button><button data-p="pip">🗗 نافذة صغيرة</button></div><button class="p" data-p="end">إنهاء وتسجيل الوقت</button>`}
const cvs=()=>{const c=pipC.getContext('2d');c.fillStyle='#10201d';c.fillRect(0,0,320,180);c.fillStyle='#eab44c';c.textAlign='center';c.font='bold 56px sans-serif';c.fillText(room?clock():'',160,115);c.fillStyle='#fff';c.font='26px sans-serif';c.fillText(room?room.s:'',160,45)};
let pipC=null,pipV=null;
async function pip(){try{if(!pipV){pipC=document.createElement('canvas');pipC.width=320;pipC.height=180;pipV=document.createElement('video');pipV.muted=true;cvs();pipV.srcObject=pipC.captureStream(2)}cvs();await pipV.play();await pipV.requestPictureInPicture()}catch(e){alert('موبايلك مش بيسمح بالنافذة الصغيرة. استخدم «تقسيم الشاشة» من زرار التطبيقات المفتوحة.')}}
setInterval(()=>{if(!room)return;const t=document.querySelector('#rt');if(t)t.textContent=clock();if(pipC)cvs()},1000);
TILES.push(['plat','🌐','المنصات']);
const prevP=draw;
draw=async function(){await prevP();
 const box=document.querySelector('#sh>div');
 if(pick&&pick!='add'&&box&&!box.querySelector('[data-p]')){const x=find(pick);if(x)box.insertAdjacentHTML('afterbegin',`<div class="seg"><button class="on" data-p="room" data-id="${esc(x.id)}">📺 ذاكر هنا</button><button data-p="plat" data-s="${esc(x.s)}">🌐 المنصة</button></div>`)}
 if(tab=='more'&&page=='plat')v.insertAdjacentHTML('beforeend',SUB.map(s=>`<div class="card"><i class="chip" style="--c:${COL[s]}">${s}</i> <b>${esc(plat(s).name)}</b><div class="seg"><button class="on" data-p="plat" data-s="${s}">افتح</button><button data-p="edit" data-s="${s}">تعديل اللينك</button></div></div>`).join(''))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const{p,s,id}=b.dataset;
 if(p=='plat')openPlat(s);
 else if(p=='edit'){const u=prompt('لينك المنصة',plat(s).url);if(u&&/^https:\/\//.test(u)){(S.links??={})[s]=u;save();draw()}}
 else if(p=='room'){const x=find(id);room={id,s:x.s,n:x.n,t:Date.now()};pick=null;roomDraw();draw()}
 else if(p=='load'){S.vid[room.id]=document.querySelector('#rv').value.trim();save();roomDraw()}
 else if(p=='pip')pip();
 else if(p=='end'){addLog(Math.round((Date.now()-room.t)/6e4));save();room=null;roomDraw();if(document.pictureInPictureElement)document.exitPictureInPicture();draw()}});
if(!S.pub&&!S.v4){S.v4=1;S.plans={};if(!S.plan.some(p=>p.ok))S.day='';else{const x=all(new Date()).find(y=>y.id=='en26');if(x&&key()=='2026-12-26')S.plan.push({id:x.id,s:x.s,n:x.n,h:x.h})}save()}
