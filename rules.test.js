// تشغيل: npm i -D @firebase/rules-unit-testing firebase && npx firebase-tools emulators:exec --only firestore "node rules.test.js"
const {initializeTestEnvironment,assertSucceeds,assertFails}=require('@firebase/rules-unit-testing');
const {writeBatch,doc,getDoc,updateDoc,serverTimestamp:ts,increment,Timestamp}=require('firebase/firestore');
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
 console.log('كل الاختبارات عدّت');await env.cleanup()})().catch(e=>{console.error(e);process.exit(1)});
