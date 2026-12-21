const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/__test'){
    let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
    const tests=fs.readFileSync(path.join(__dirname,'campaign-browser.js'),'utf8');
    html=html.replace(/\}\)\(\);\s*<\/script>/,()=>tests+'\n})();</script>');
    res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(html);return;
  }
  const target=path.resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
  if(!target.startsWith(root+path.sep)||!fs.existsSync(target)||!fs.statSync(target).isFile()){res.writeHead(404);res.end('Not found');return;}
  res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png'})[path.extname(target)]||'text/plain');
  res.setHeader('Cache-Control','no-store');fs.createReadStream(target).pipe(res);
});
server.listen(Number(process.env.PORT)||4173,'127.0.0.1',()=>console.log('VASPUNCH: http://127.0.0.1:'+server.address().port+' | browser tests: /__test'));
