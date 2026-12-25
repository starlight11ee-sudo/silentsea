const {execSync,spawn}=require('child_process'),fs=require('fs');
if(!fs.existsSync('xray')){execSync('unzip -o xray.zip xray geoip.dat geosite.dat && chmod +x xray',{stdio:'inherit'});}
const port=process.env.PORT||8080, uuid=process.env.UUID, path=process.env.WSPATH||'/vless';
const cfg={log:{loglevel:'warning'},inbounds:[{port:+port,protocol:'vless',settings:{clients:[{id:uuid}],decryption:'none'},streamSettings:{network:'ws',wsSettings:{path}}}],outbounds:[{protocol:'freedom'}]};
fs.writeFileSync('config.json',JSON.stringify(cfg));
spawn('./xray',['run','-c','config.json'],{stdio:'inherit'});
