import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
test('every groundwater locate click loads matching details and focuses the marker',()=>{
 for(const file of ['docs/app.js','public/app.js']){
  const source=fs.readFileSync(file,'utf8');
  const start=source.indexOf('$("publicResults").addEventListener("click",');
  const end=source.indexOf('$("publicDetail").addEventListener',start);
  let click;const details=[],focused=[];
  const context=vm.createContext({$:()=>({addEventListener:(type,handler)=>{click=handler}}),state:{markers:new Map([['a',{id:'a'}],['b',{id:'b'}]])},showPublicDetail:id=>details.push(id),focusMarker:m=>focused.push(m.id),window:{}});
  vm.runInContext(source.slice(start,end),context);
  for(const id of ['a','b'])click({target:{closest:()=>({dataset:{locate:id}})}});
  assert.deepEqual(details,['a','b']);assert.deepEqual(focused,['a','b']);
 }
});
