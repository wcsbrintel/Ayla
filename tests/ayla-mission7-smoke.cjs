/* AY-007 regression tests. Runs with Node, no external dependencies. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=['game.js','mission7.js','missions-v2.js'];
for(const path of files){new (require('vm').Script)(fs.readFileSync(path,'utf8'),{filename:path});}
const html=fs.readFileSync('index.html','utf8');
for(const required of ['missionCard7','missionPlay7','missionReplay7','mission7.js','mission7.css'])assert(html.includes(required),required);
const localData=new Map();
const context={window:{},localStorage:{getItem:k=>localData.get(k)||null,setItem:(k,v)=>localData.set(k,v),removeItem:k=>localData.delete(k)},console,
btoa:s=>Buffer.from(s,'binary').toString('base64'),atob:s=>Buffer.from(s,'base64').toString('binary'),escape,unescape,encodeURIComponent,decodeURIComponent};
vm.createContext(context);
vm.runInContext(fs.readFileSync('mission7.js','utf8'),context,{filename:'mission7.js'});
vm.runInContext(fs.readFileSync('missions-v2.js','utf8'),context,{filename:'missions-v2.js'});
const m=context.window.AYLAMissionsV2,s=context.window.AYLAMissionSeven;
assert(m.ids.includes('AY-007'));
assert(!m.unlocked('AY-007'));
for(const lang of ['pt','en','es']){
 const t=s.copy(lang);assert.equal(t.sources.length,4);assert.equal(t.answers1.length,3);assert.equal(t.answers2.length,3);assert.equal(t.answers3.length,3);
 const picture=s.renderEvidence(3,lang,m.load('AY-007'));assert(picture.includes('收件人：林海'));
 const map=s.renderMap(lang,m.load('AY-007'));assert(map.includes('m7-route'));assert(map.includes('m7-zone'));
 assert(s.renderNetwork(lang,m.load('AY-007')).includes('Tomás Valdez'));
}
assert(s.verifiedTranslation(1));assert(!s.verifiedTranslation(0));assert(s.verifiedMap('seizure','warehouse'));
assert(!s.verifiedMap('asia','warehouse'));
for(const key of ['AY-001','AY-002','AY-003','AY-004'])assert(m.save(key,{done:true}));
m.markNews();assert(m.promote());m.save('AY-005',{done:true});m.save('AY-006',{done:true});
assert(m.unlocked('AY-007'));assert(m.choose('AY-007'));
assert(m.save('AY-007',{mentorMet:true,sources:[0,1,2,3],m7Decoded:true,m7RouteChecked:true,m7ZoneChecked:true}));
const restored=m.load('AY-007');assert(restored.m7Decoded&&restored.m7RouteChecked&&restored.m7ZoneChecked);
const backup=m.copyCode();assert(m.resetAll());assert(!m.unlocked('AY-007'));assert(m.importCode(backup));assert(m.unlocked('AY-007'));
assert(m.load('AY-007').m7Decoded);
console.log('AY-007: language, evidence, map, unlock, progress backup checks passed.');
