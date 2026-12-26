// أناشيدك وابتهالاتك: بتضيف ملفاتك الصوتية وتشتغل من غير نت
TILES.push(['nsh','🎧','أناشيد وابتهالات']);
let nshUrls=[];const prevN=draw;
draw=async function(){await prevN();
 if(tab=='more'&&page=='nsh'){let f=[];try{f=(await db('readonly',s=>s.getAll())).filter(x=>x.sub=='nasheed')}catch(e){}if(page!='nsh')return;nshUrls.forEach(URL.revokeObjectURL);nshUrls=[];
  v.insertAdjacentHTML('beforeend',`<label class="card" style="display:block;text-align:center">➕ ضيف ملفات صوت من موبايلك<input type="file" id="nsu" accept="audio/*" multiple hidden></label>`+f.map(x=>{const u=URL.createObjectURL(x.blob);nshUrls.push(u);return`<div class="card">${esc(x.name)}<audio controls src="${u}" style="width:100%"></audio></div>`}).join('')+['نصر الدين طوبار ابتهالات','يوسف التهامي'].map(q=>`<a class="rem" target="_blank" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}">🔎 ${q} على يوتيوب</a>`).join(''))}};
document.addEventListener('change',async e=>{if(e.target.id!='nsu')return;try{for(const f of e.target.files)await db('readwrite',s=>s.add({blob:f,name:f.name,sub:'nasheed'}))}catch(x){alert('الملف ما اتحفظش')}draw()});
draw();
