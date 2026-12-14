const fs=require('fs');
const path=require('path');

const root=__dirname;
const out=path.join(root,'dist');
const entries=['index.html','My Daily Steps.html','app.js','styles.css','sw.js','manifest.webmanifest','icon.svg','activities'];

fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});

for(const entry of entries){
 const source=path.join(root,entry);
 const target=path.join(out,entry);
 if(fs.statSync(source).isDirectory()){
  fs.cpSync(source,target,{recursive:true});
 }else{
  fs.copyFileSync(source,target);
 }
}

console.log('Static website built in dist/');
