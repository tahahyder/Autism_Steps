const http=require('http');
const fs=require('fs');
const path=require('path');

const root=path.resolve(process.argv[2]||'.');
const port=Number(process.env.PORT)||3000;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.json':'application/json; charset=utf-8'};

http.createServer((request,response)=>{
 const pathname=decodeURIComponent(new URL(request.url,'http://localhost').pathname);
 let file=path.join(root,pathname==='/'?'index.html':pathname);
 if(!file.startsWith(root))return response.writeHead(403).end('Forbidden');
 if(!path.extname(file))file=path.join(file,'index.html');
 fs.stat(file,(error,stat)=>{
  if(error||!stat.isFile()){
   response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});
   return response.end('Not found');
  }
  response.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
  fs.createReadStream(file).pipe(response);
 });
}).listen(port,'0.0.0.0',()=>{
 console.log(`My Daily Steps is running at http://localhost:${port}`);
});
