const https=require('https'),fs=require('fs');
function get(url){https.get(url,r=>{if(r.statusCode>=300&&r.statusCode<400&&r.headers.location){r.resume();get(r.headers.location);}else if(r.statusCode!==200){console.error('download failed',r.statusCode);process.exit(1);}else{const f=fs.createWriteStream('xray.zip');r.pipe(f);f.on('finish',()=>{f.close();console.log('xray.zip downloaded',fs.statSync('xray.zip').size);});}}).on('error',e=>{console.error(e);process.exit(1);});}
get('https://github.com/XTLS/Xray-core/releases/latest/download/Xray-linux-64.zip');
