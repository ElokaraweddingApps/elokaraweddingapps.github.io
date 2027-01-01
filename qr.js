// Pembuat kode QR (mode byte, versi 1-22). (c) 2026 Elokara Wedding
const QR=(()=>{
const EC={L:[7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28],M:[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28],Q:[13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30],H:[17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24]};
const BL={L:[1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9],M:[1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17],Q:[1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23],H:[1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34]};
const FB={L:1,M:0,Q:3,H:2};
const mentah=v=>{let r=(16*v+128)*v+64;if(v>1){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>6)r-=36}return r};
const isi=(v,l)=>Math.floor(mentah(v)/8)-EC[l][v-1]*BL[l][v-1];
const kali=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&255};
const pembagi=n=>{const r=Array(n).fill(0);r[n-1]=1;let a=1;for(let i=0;i<n;i++){for(let j=0;j<n;j++){r[j]=kali(r[j],a);if(j+1<n)r[j]^=r[j+1]}a=kali(a,2)}return r};
const sisa=(d,p)=>{const r=p.map(()=>0);for(const b of d){const f=b^r.shift();r.push(0);p.forEach((c,i)=>r[i]^=kali(c,f))}return r};
const jajar=v=>{if(v==1)return[];const n=Math.floor(v/7)+2,s=v*4+17,l=Math.ceil((v*4+4)/(n*2-2))*2,r=[6];for(let p=s-7;r.length<n;p-=l)r.splice(1,0,p);return r};
const TOPENG=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
// kerangka: pola tetap dan tempat yang tidak boleh diisi data
const rangka=(v,l,m)=>{const s=v*4+17,g=Array.from({length:s},()=>Array(s).fill(0)),f=g.map(r=>r.slice()),set=(x,y,b)=>{if(x>=0&&y>=0&&x<s&&y<s){g[y][x]=b?1:0;f[y][x]=1}};
for(let i=0;i<s;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
for(const[a,b]of[[3,3],[s-4,3],[3,s-4]])for(let y=-4;y<5;y++)for(let x=-4;x<5;x++){const d=Math.max(Math.abs(x),Math.abs(y));set(a+x,b+y,d!=2&&d!=4)}
const p=jajar(v),n=p.length;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!(i==0&&j==0||i==0&&j==n-1||i==n-1&&j==0))for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)set(p[i]+x,p[j]+y,Math.max(Math.abs(x),Math.abs(y))!=1);
const d=FB[l]<<3|m;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=(d<<10|r)^0x5412,k=i=>(b>>>i)&1;
for(let i=0;i<6;i++)set(8,i,k(i));set(8,7,k(6));set(8,8,k(7));set(7,8,k(8));for(let i=9;i<15;i++)set(14-i,8,k(i));for(let i=0;i<8;i++)set(s-1-i,8,k(i));for(let i=8;i<15;i++)set(8,s-15+i,k(i));set(8,s-8,1);
if(v>6){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=v<<12|r;for(let i=0;i<18;i++){const a=s-11+i%3,c=Math.floor(i/3);set(a,c,(b>>>i)&1);set(c,a,(b>>>i)&1)}}
return{s,g,f}};
const jalur=(s,f,cb)=>{let i=0;for(let r=s-1;r>=1;r-=2){if(r==6)r=5;for(let v=0;v<s;v++)for(let j=0;j<2;j++){const x=r-j,y=((r+1)&2)==0?s-1-v:v;if(!f[y][x])cb(x,y,i++)}}};
const nilai=g=>{const s=g.length;let n=0,t=0;for(const a of[g,g[0].map((_,i)=>g.map(r=>r[i]))])for(const r of a){let c=1;for(let i=1;i<=s;i++){if(i<s&&r[i]==r[i-1])c++;else{if(c>4)n+=c-2;c=1}}const q=r.join('');for(let i=q.indexOf('1011101');i>=0;i=q.indexOf('1011101',i+1)){if(/^0*$/.test(q.slice(Math.max(0,i-4),i))||/^0*$/.test(q.slice(i+7,i+11)))n+=40}}
for(let y=0;y<s;y++)for(let x=0;x<s;x++){t+=g[y][x];if(x&&y&&g[y][x]==g[y-1][x]&&g[y][x]==g[y][x-1]&&g[y][x]==g[y-1][x-1])n+=3}return n+Math.floor(Math.abs(t*20-s*s*10)/(s*s))*10};
const buat=(teks,l='M',v=0,m=-1)=>{const b=new TextEncoder().encode(teks);if(!v)for(v=1;v<23;v++)if(4+(v<10?8:16)+b.length*8<=isi(v,l)*8)break;if(v>22)throw Error('QR terlalu panjang');
const bit=[],t=(x,n)=>{for(let i=n-1;i>=0;i--)bit.push((x>>>i)&1)},kap=isi(v,l);t(4,4);t(b.length,v<10?8:16);b.forEach(x=>t(x,8));t(0,Math.min(4,kap*8-bit.length));t(0,(8-bit.length%8)%8);for(let p=0xEC;bit.length<kap*8;p^=0xEC^0x11)t(p,8);
const d=[];for(let i=0;i<bit.length;i+=8)d.push(parseInt(bit.slice(i,i+8).join(''),2));
const nb=BL[l][v-1],e=EC[l][v-1],raw=Math.floor(mentah(v)/8),pendek=nb-raw%nb,pj=Math.floor(raw/nb),bag=pembagi(e),B=[];let k=0;for(let i=0;i<nb;i++){const a=d.slice(k,k+pj-e+(i<pendek?0:1));k+=a.length;B.push([a,sisa(a,bag)])}
const u=[];for(let i=0;i<=pj-e;i++)for(const[a]of B)if(i<a.length)u.push(a[i]);for(let i=0;i<e;i++)for(const[,c]of B)u.push(c[i]);
let pilih;for(let z=0;z<8;z++){if(m>=0&&z!=m)continue;const{s,g,f}=rangka(v,l,z);jalur(s,f,(x,y,i)=>{const q=i<u.length*8?(u[i>>3]>>>(7-(i&7)))&1:0;g[y][x]=q^(TOPENG[z](x,y)==0?1:0)});const n=nilai(g);if(!pilih||n<pilih.n)pilih={n,g}}return pilih.g};
return{buat,EC,BL,FB,mentah,isi,rangka,jalur,TOPENG}})();
