import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
test('surface page starts and filters records after removed controls',()=>{
 const html=fs.readFileSync('docs/index.html','utf8');
 const elements=new Map([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],{value:'',innerHTML:'',classList:{toggle(){}},setAttribute(){}}]));
 const context=vm.createContext({window:{},document:{getElementById:id=>elements.get(id)||null,addEventListener(){}},console});
 for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) vm.runInContext(m[1],context);
 assert.equal(elements.get('count').textContent,'41 筆');
 assert.ok(elements.get('station').innerHTML.includes('全部工作站'));
 elements.get('search').value='后里圳示範發電廠';elements.get('search').oninput();
 assert.equal(elements.get('count').textContent,'1 筆');
 elements.get('search').value='';elements.get('search').oninput();
 assert.equal(elements.get('count').textContent,'41 筆');
 assert.ok(!elements.has('status')&&!elements.has('coords')&&!elements.has('reset'));
});
