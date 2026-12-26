// حذف المحاضرات واسترجاعها، أذكار بزر تجاهل، ومنع تكرار العناصر
{const a0=all;all=u=>a0(u).filter(x=>!S.del?.[x.id])}
TILES.push(['bin','🗑️','المحذوفات']);
const inner=draw;let busy=false,again=false;
async function extras(){
 const box=document.querySelector('#sh>div');
 if(pick&&pick!='add'&&box&&!box.querySelector('[data-fx]'))box.insertAdjacentHTML('beforeend','<button class="danger" data-fx="del">🗑️ حذف المحاضرة</button>');
 if(tab=='today'){const b=v.querySelector('button.p[data-az]');if(b){const k=b.dataset.az;b.outerHTML=`<div class="card"><b>${b.textContent.replace('، اقرأها','')}</b><div class="seg"><button class="on" data-az="${k}">اقرأ</button><button data-fx="skip" data-k="${k}">تجاهل دلوقتي</button></div></div>`}}
 if(tab=='more'&&page=='bin'){const l=a0all().filter(x=>S.del?.[x.id]);v.insertAdjacentHTML('beforeend',l.map(x=>`<div class="row"><span><b>${esc(x.s)}</b> ${esc(x.n)}<small>${hm(x.h)}</small></span><button data-fx="back" data-k="${esc(x.id)}">↩️ استرجاع</button></div>`).join('')||'<div class="card">مفيش محاضرات محذوفة</div>')}}
const a0all=()=>{const d=S.del;S.del={};const l=all(new Date(Date.now()+200*DAY));S.del=d;return l};
draw=async function(){if(busy){again=true;return}busy=true;try{do{again=false;await inner();await extras()}while(again)}finally{busy=false}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-fx]');if(!b)return;const{fx,k}=b.dataset;
 if(fx=='del'){if(!confirm('تحذف المحاضرة دي من جدولك؟ تقدر ترجعها من «المحذوفات».'))return;(S.del??={})[pick]=1;S.plan=S.plan.filter(p=>p.id!=pick);S.plans={};pick=null}
 else if(fx=='back'){delete S.del[k];S.day=S.plan.some(p=>p.ok)?S.day:''}
 else if(fx=='skip')(S.azd??={})[key()+k]=1;
 save();draw()});
draw();
