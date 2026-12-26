// ترحيل 25 و26 على المدة كلها، وتسمية المحاضرة لما تنزل، وملف PDF لكل درس
if(!S.pub&&!S.v5){S.v5=1;S.boost={};S.made??={};S.made['2026-12-25']=S.made['2026-12-26']=1;
 for(let i=0;i<52;i++){const k=key(new Date(2026,11,29+i));S.boost[k]=.25}S.plans={};save()}
LINKS['إنجليزي'][0]='منصة أحمد طارق';
{const a2=all;all=u=>a2(u).map(x=>S.ren?.[x.id]?{...x,n:S.ren[x.id]}:x)}
let fileUrls=[];
async function lessonFiles(box,id){let f=[];try{f=(await db('readonly',s=>s.getAll())).filter(x=>x.lid==id)}catch(e){}
 box.innerHTML=f.map(x=>{const u=URL.createObjectURL(x.blob);fileUrls.push(u);return`<a class="rem" href="${u}" target="_blank">📄 ${esc(x.name)}</a>`}).join('')}
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id=='lf'&&room){const id=room.id,sb=room.s;try{for(const f of t.files)await db('readwrite',s=>s.add({blob:f,name:f.name,sub:sb,lid:id}))}catch(x){alert('الملف ما اتحفظش')}const b=document.querySelector('#lfl');if(b)lessonFiles(b,id)}
 else if(t.id=='rn'&&pick&&t.value.trim()){(S.ren??={})[pick]=t.value.trim();save();draw()}});
{const r0=roomDraw;roomDraw=function(){if(room){S.vid??={};const l=S.meta?.[room.id]?.link;if(!S.vid[room.id]&&l)S.vid[room.id]=l}r0();
 if(!room)return;const el=document.querySelector('#room');
 el.insertAdjacentHTML('beforeend',`<label class="card" style="display:block">📎 ضيف PDF أو ملزمة للدرس<input type="file" id="lf" accept="application/pdf,image/*" multiple hidden></label><div id="lfl"></div>`);lessonFiles(el.querySelector('#lfl'),room.id)}}
const prevE=draw;
draw=async function(){await prevE();const box=document.querySelector('#sh>div');
 if(pick&&pick!='add'&&box&&!box.querySelector('#rn')){const x=find(pick);if(x)box.insertAdjacentHTML('beforeend',`<small>اسم المحاضرة (زي ما هو على المنصة)</small><input id="rn" value="${esc(x.n)}">`)}};
