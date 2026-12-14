import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {test} from 'node:test';
const read=p=>readFileSync(p,'utf8');
const slugs=['seal-impression','ink-dilution','silk-tension','layer-proof','burnish-traverse','stone-cradle','grain-loupe','paste-gate'];
const pkg=JSON.parse(read('package.json'));
test('repository has only top-level component sources',()=>{
  assert(!existsSync('src'));assert.equal(read('llms.txt'),read('llm.txt'));
  for(const slug of slugs){
    const data=JSON.parse(read(slug+'/package.json'));
    assert.equal(data.name,pkg.name+'-'+slug);
    assert.equal(data.version,pkg.version);
    assert.equal(data.repository.directory,slug);
    assert.equal(data.exports['.'],'./'+slug+'.js');
    assert(!data.dependencies);
    assert.match(read(slug+'/index.html'),new RegExp('<sealcurrent-'+slug+'>'));
    assert.equal(read(slug+'/LICENSE'),read('LICENSE'));
    assert.equal(readdirSync(slug).filter(p=>p.endsWith('.js')).length,1);
  }
});
test('gallery imports and links every standalone control',()=>{
  for(const slug of slugs){
    assert(read('index.html').includes('./'+slug+'/'));
    assert(read('sealcurrent-ui.js').includes('./'+slug+'/'+slug+'.js'));
    assert.equal(pkg.exports['./'+slug],'./'+slug+'/'+slug+'.js');
  }
});
