// تشغيل: npm i -D @firebase/rules-unit-testing firebase && npx firebase-tools emulators:exec --only firestore "node rules.test.js"
const {initializeTestEnvironment,assertSucceeds,assertFails}=require('@firebase/rules-unit-testing');
const {writeBatch,doc,getDoc,updateDoc,setDoc,deleteDoc,serverTimestamp:ts,increment,Timestamp}=require('firebase/firestore');
const fs=require('fs');
(async()=>{const env=await initializeTestEnvironment({projectId:'demo-sakina',firestore:{rules:fs.readFileSync('firestore.rules','utf8')}});
 const db=u=>env.authenticatedContext(u).firestore(),code=g=>g.padEnd(24,'x');
 const make=(g,max)=>{const d=db('own'),b=writeBatch(d);b.set(doc(d,'groups',g),{name:g,ownerId:'own',createdAt:ts(),maxMembers:max,count:1,inviteCode:code(g),last:'own'});b.set(doc(d,`groups/${g}/members/own`),{uid:'own',role:'owner',joinedAt:ts(),name:'o',stats:{}});b.set(doc(d,'invitations',code(g)),{groupId:g,createdBy:'own',active:true,expiresAt:Timestamp.fromMillis(Date.now()+864e5)});return b.commit()};
 const join=(u,g,c=code(g))=>{const d=db(u),b=writeBatch(d);b.set(doc(d,`groups/${g}/members/${u}`),{uid:u,role:'member',joinedAt:ts(),name:u,code:c,stats:{}});b.update(doc(d,'groups',g),{count:increment(1),last:u});return b.commit()};
 await assertSucceeds(make('a',50));await assertSucceeds(make('b',9));
 for(let i=1;i<=8;i++){await assertSucceeds(join('u'+i,'a'));await assertSucceeds(join('u'+i,'b'))}
 await assertFails(join('u9','b'));                       // مليانة
 await assertFails(join('z','a',code('b')));              // كود غرفة تانية
 await assertFails(getDoc(doc(db('z'),'groups/a')));       // مش عضو
 await assertFails(updateDoc(doc(db('u1'),'groups/a/members/u1'),{role:'admin'})); // ترقية نفسه
 await assertSucceeds(make('c',50));for(let i=1;i<=49;i++)await assertSucceeds(join('m'+i,'c'));   // 50 عضو
 await assertFails(join('m50','c'));                                                                  // رقم 51
 await assertSucceeds(updateDoc(doc(db('own'),'groups/a/members/u1'),{role:'admin'}));
 await assertFails(updateDoc(doc(db('u1'),'groups/a/members/u2'),{role:'admin'}));                    // المشرف مايرقيش
 const kick=(by,who)=>{const d=db(by),b=writeBatch(d);b.delete(doc(d,`groups/a/members/${who}`));b.update(doc(d,'groups','a'),{count:increment(-1),last:who});return b.commit()};
 await assertFails(kick('u2','u3'));await assertSucceeds(kick('u1','u3'));await assertFails(kick('u1','own'));await assertSucceeds(kick('u4','u4'));
 const msg=(u,id)=>doc(db(u),`groups/a/shared/${id}`);
 await assertSucceeds(setDoc(msg('u2','s1'),{by:'u2',name:'u2',text:'hi',at:ts()}));
 await assertSucceeds(updateDoc(msg('u2','s1'),{text:'hello'}));await assertFails(updateDoc(msg('u5','s1'),{text:'x'}));
 await assertFails(getDoc(msg('z','s1')));await assertFails(deleteDoc(msg('u5','s1')));await assertSucceeds(deleteDoc(msg('u1','s1')));
 await assertSucceeds(updateDoc(doc(db('own'),'invitations',code('a')),{active:false}));await assertFails(join('late','a'));
 await assertFails(deleteDoc(doc(db('own'),'groups/b')));
 // انتهاء الدعوة
 const owner=db('own'),inv=(c,g,ms)=>setDoc(doc(owner,'invitations',c),{groupId:g,createdBy:'own',active:true,expiresAt:Timestamp.fromMillis(Date.now()+ms)});
 await assertSucceeds(make('e',50));
 await assertFails(inv(code('past'),'e',-60000));                       // تاريخ فات
 await assertFails(inv(code('long'),'e',40*864e5));                     // أطول من 31 يوم
 await env.withSecurityRulesDisabled(c=>updateDoc(doc(c.firestore(),'invitations',code('e')),{expiresAt:Timestamp.fromMillis(Date.now()-1000)}));
 await assertFails(join('x1','e'));                                     // دعوة منتهية
 // تجديد الدعوة
 const renew=(by,g,old,neu)=>{const d=db(by),b=writeBatch(d);b.delete(doc(d,'invitations',old));b.set(doc(d,'invitations',neu),{groupId:g,createdBy:by,active:true,expiresAt:Timestamp.fromMillis(Date.now()+864e5)});b.update(doc(d,'groups',g),{inviteCode:neu});return b.commit()};
 await assertFails(renew('x1','e',code('e'),code('hack')));             // غير المالك
 await assertSucceeds(renew('own','e',code('e'),code('new')));
 await assertFails(join('x1','e'));                                     // الكود القديم
 await assertSucceeds(join('x1','e',code('new')));
 // تعطيل (حذف) الغرفة
 await assertFails(updateDoc(doc(owner,'groups/e'),{deleted:true}));    // لسه فيها أعضاء
 await assertSucceeds(make('f',50));
 await assertFails(updateDoc(doc(db('x1'),'groups/f'),{deleted:true})); // غير المالك
 await assertSucceeds(updateDoc(doc(owner,'groups/f'),{deleted:true}));
 await assertFails(join('x2','f'));
 await assertFails(getDoc(doc(owner,'groups/f')));
 await assertFails(updateDoc(doc(owner,'groups/f'),{deleted:false}));
 await assertFails(make('f',50));                                       // الـID مايتعادش
 console.log('كل الاختبارات عدّت');await env.cleanup()})().catch(e=>{console.error(e);process.exit(1)});
