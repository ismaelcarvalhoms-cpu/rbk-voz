// Motor: compara o que foi ouvido com a letra e separa as partes da música.
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const toWords=s=>s.split(/\s+/).map(norm).filter(Boolean);
function sim(a,b){
  if(a===b)return 1;
  const n=a.length,m=b.length;if(Math.min(n,m)<3)return 0;
  let r=[...Array(m+1).keys()];
  for(let i=1;i<=n;i++){let q=[i];for(let j=1;j<=m;j++)q[j]=Math.min(r[j]+1,q[j-1]+1,r[j-1]+(a[i-1]===b[j-1]?0:1));r=q}
  const v=1-r[m]/Math.max(n,m);return v>=.6?v:0;
}
// Dadas as palavras ouvidas e a posição atual p (próxima palavra a cantar), devolve a nova posição.
function follow(L,p,heard){
  const h=heard.slice(-8),m=h.length;if(!m)return p;
  const a=Math.max(0,p-10),b=Math.min(L.length,p+60),n=b-a;
  let row=Array(n+1).fill(0),best=null;
  for(let i=1;i<=m;i++){
    const cur=[0];
    for(let j=1;j<=n;j++){
      const w=L[a+j-1],s=sim(h[i-1],w),val=w.length<3?1:2;
      cur[j]=Math.max(0,row[j-1]+(s?s*val:-1),row[j]-.7,cur[j-1]-.7);
      if(s&&i>=m-1&&cur[j]>=row[j-1]){
        const pos=a+j,d=pos-p,sc=cur[j]-(i<m?.8:0);
        const need=d<0?4.5:d<=3?1.8:d<=14?2.8:9;
        const net=sc-(d<0?-d*.3:Math.max(0,d-2)*.06);
        if(sc>=need&&(!best||net>best.net+1e-9))best={pos,net};
      }
    }
    row=cur;
  }
  // Recuo pequeno costuma ser palavra corrigida pelo reconhecedor: não volta a tela.
  return best?(best.pos<p&&p-best.pos<5?p:best.pos):p;
}
function parse(text){
  let raw=text.replace(/\r/g,'').split('\n').map(x=>x.trim()),title='';
  const k=raw.findIndex(x=>/^can[çc][ãa]o de .+\d{4}$/i.test(x));
  if(k>0&&k<5){title=raw.slice(0,k).filter(Boolean).pop()||'';raw=raw.slice(k+1)}
  raw=raw.filter(x=>!/^(vis[ãa]o geral|letras?|ouvir|v[íi]deos?)$/i.test(x));
  const secs=[];let cur=[];
  const cut=()=>{if(cur.length)secs.push(cur);cur=[]};
  while(raw.length&&!raw[0])raw.shift();while(raw.length&&!raw[raw.length-1])raw.pop();
  if(raw.some(x=>!x)){for(const x of raw)x?cur.push(x):cut();cut()}
  else{
    const key=raw.map(x=>toWords(x).join(' ')),nx={},pv={};
    key.forEach((x,i)=>{(nx[x]??=new Set).add(key[i+1]);(pv[x]??=new Set).add(key[i-1])});
    raw.forEach((x,i)=>{if(i&&(nx[key[i-1]].size>1||pv[key[i]].size>1))cut();cur.push(x)});cut();
  }
  return{title,secs};
}
