import { copyFile, readFile, mkdir, rm, writeFile } from 'node:fs/promises';
const dirs=['seal-impression','ink-dilution','silk-tension','layer-proof','burnish-traverse','stone-cradle','grain-loupe','paste-gate'];
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','studio.css','sealcurrent-ui.js','LICENSE','llm.txt','llms.txt','ACCESSIBILITY.md','README.md','RELEASE.md','SECURITY.md','CHANGELOG.md'])await copyFile(file,'dist/'+file);
await writeFile('dist/.nojekyll','');
const sha=process.env.GITHUB_SHA??null;
if(sha!==null && !/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid GITHUB_SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
for(const slug of dirs){
  await mkdir('dist/'+slug);
  for(const file of ['index.html','README.md',slug+'.js'])await copyFile(slug+'/'+file,'dist/'+slug+'/'+file);
}
