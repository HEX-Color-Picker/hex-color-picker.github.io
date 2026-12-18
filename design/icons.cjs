const s=require('sharp'),fs=require('fs');
const root='..', svg=fs.readFileSync(root+'/public/logo.svg');
const png=(n)=>s(svg,{density:1200}).resize(n,n).png().toBuffer();
const padded=async(n,inner,bg)=>s({create:{width:n,height:n,channels:4,background:bg}}).composite([{input:await png(inner),gravity:'center'}]).png().toBuffer();
(async()=>{
 const P=root+'/public/', E=root+'/design/exports/'; fs.mkdirSync(E,{recursive:true});
 fs.writeFileSync(P+'icon-192.png',await png(192));
 fs.writeFileSync(P+'icon-512.png',await png(512));
 fs.writeFileSync(P+'icon-maskable-512.png',await padded(512,330,'#ffffff'));
 fs.writeFileSync(P+'apple-touch-icon.png',await padded(180,136,'#ffffff'));
 // multi-size ICO
 const sizes=[16,32,48], imgs=await Promise.all(sizes.map(png));
 const head=Buffer.alloc(6+16*sizes.length); head.writeUInt16LE(0,0);head.writeUInt16LE(1,2);head.writeUInt16LE(sizes.length,4);
 let off=head.length; sizes.forEach((n,i)=>{const o=6+16*i;head[o]=n;head[o+1]=n;head[o+2]=0;head[o+3]=0;head.writeUInt16LE(1,o+4);head.writeUInt16LE(32,o+6);head.writeUInt32LE(imgs[i].length,o+8);head.writeUInt32LE(off,o+12);off+=imgs[i].length;});
 fs.writeFileSync(P+'favicon.ico',Buffer.concat([head,...imgs]));
 // directory-submission exports
 for (const n of [1024,512,256,240,128]) fs.writeFileSync(E+`logo-${n}.png`,await png(n));
 fs.writeFileSync(E+'logo-1024-white-bg.png',await padded(1024,760,'#ffffff'));
 fs.writeFileSync(E+'logo-1024-dark-bg.png',await padded(1024,760,'#15161a'));
 console.log('icons ok');
})();
