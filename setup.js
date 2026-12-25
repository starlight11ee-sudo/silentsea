const https=require('https'),fs=require('fs');
const url='https://github.com/XTLS/Xray-core/releases/latest/download/Xray-linux-64.zip';
https.get(url,r=>{if(r.statusCode>=300&&r.headers.location){https.get(r.headers.location,r2=>r2.pipe(fs.createWriteStream('xray.zip')));}else r.pipe(fs.createWriteStream('xray.zip'));});
