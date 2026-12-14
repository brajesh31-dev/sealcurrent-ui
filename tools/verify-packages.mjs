import {execFileSync as shell} from 'node:child_process';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
const temp=mkdtempSync(join(tmpdir(),'sealcurrent-pack-'));
const slugs=['seal-impression','ink-dilution','silk-tension','layer-proof','burnish-traverse','stone-cradle','grain-loupe','paste-gate'];
const npm=(args,cwd=process.cwd())=>shell('npm',args,{cwd,env:{...process.env,npm_config_cache:join(temp,'cache')},encoding:'utf8',stdio:['ignore','pipe','pipe']});
try{
  for(const dir of ['.',...slugs]){
    const pack=JSON.parse(npm(['pack',dir==='.'?'.':'./'+dir,'--json','--ignore-scripts','--pack-destination',temp]))[0];
    assert(pack.integrity?.startsWith('sha512-'));
    assert(pack.files.some(({path})=>path==='LICENSE'));
    assert(pack.files.every(({path})=>!path.startsWith('.')&&!path.endsWith('.html')));
    if(dir!=='.') assert.deepEqual(pack.files.filter(f=>f.path.endsWith('.js')).map(f=>f.path),[dir+'.js']);
    const work=join(temp,dir==='.'?'umbrella':dir);mkdirSync(work);
    writeFileSync(join(work,'package.json'),'{"private":true,"type":"module"}\n');
    npm(['install','--offline','--ignore-scripts','--no-audit','--no-fund',join(temp,pack.filename)],work);
    const probe='import assert from "node:assert/strict";\nglobalThis.HTMLElement=class {}; const tags=new Map();globalThis.customElements={get:t=>tags.get(t),define:(t,c)=>tags.set(t,c)};\nawait import('+JSON.stringify(pack.name)+');\nassert.deepEqual([...tags.keys()].sort(),'+JSON.stringify((dir==='.'?slugs:[dir]).map(s=>'sealcurrent-'+s).sort())+');';
    writeFileSync(join(work,'probe.mjs'),probe);
    shell(process.execPath,['probe.mjs'],{cwd:work});
    console.log(pack.name+'@'+pack.version+' packed, integrity recorded, installed offline and registered only expected tags');
  }
}finally{rmSync(temp,{force:true,recursive:true});}
