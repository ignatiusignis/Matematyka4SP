import type {GridRow,GridCell} from '../components/WrittenGrid';
export type Operation='add'|'sub'|'mul'|'div';
export interface WrittenModel {rows:GridRow[];expected:Record<string,string>;result:number}
export function written(op:Operation,a:number,b:number):WrittenModel{
if(![a,b].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=999999)||op==='sub'&&b>a||op==='div'&&(b<1||a%b!==0))throw new RangeError('Nieprawidłowe liczby');
const result=op==='add'?a+b:op==='sub'?a-b:op==='mul'?a*b:a/b;
const width=op==='add'?Math.max(String(a).length,String(b).length)+2:op==='mul'?String(a).length+String(b).length+1:Math.max(String(a).length,String(b).length,String(result).length,op==='div'?String(b).length+2:0)+1;
const rows:GridRow[]=[],expected:Record<string,string>={};
function row(id:string,s:string,kind:'digits'|'helpers'='digits',edit=false,shift=0,rel?:(i:number)=>string[]){const padded=s.padStart(width-shift,' ')+' '.repeat(shift);const cells:GridCell[]=Array.from(padded,(d,i)=>{const key=id+i;const structural=op==='add'?(id==='h'?i>=width-Math.max(String(a).length,String(b).length)&&i<width-1:id==='r'&&i>0):op==='mul'?(id.startsWith('h')?i>=width-String(a).length&&i<width-1:id==='sumh'?i>0&&i<width-1:id==='r'?i>0:id.startsWith('p')&&i>=width-String(a).length-1-shift&&i<width-shift):false;const editable=edit&&(structural||d!==' ');if(editable)expected[key]=d===' '?'':d;return {id:key,digit:editable?'':d,editable,related:rel?.(i),label:id+', kolumna '+(width-i)};});rows.push({kind,cells});}
const rule=()=>rows.push({kind:'rule',cells:[]});
const links=(i:number)=>['a'+i,'b'+i,'h'+i];
if(op==='add'||op==='sub'){
let carry=0;const h=Array(width).fill(' ');for(let i=width-1;i>0;i--){const x=Number(String(a).padStart(width,'0')[i]),y=Number(String(b).padStart(width,'0')[i]);carry=op==='add'?Math.floor((x+y+carry)/10):Number(x-y-carry<0);if(carry&&i-1>=width-Math.max(String(a).length,String(b).length))h[i-1]=String(carry);}
row('h',h.join(''),'helpers',true);row('a',String(a));row('b',(op==='add'?'+':'−')+String(b).padStart(width-1,' '));rule();row('r',String(result),'digits',true,0,links);
}else if(op==='mul'){
const digits=String(b).split('').reverse().map(Number);digits.forEach((d,j)=>{let carry=0;const h=Array(width).fill(' ');for(let k=String(a).length-1;k>=0;k--){carry=Math.floor((Number(String(a)[k])*d+carry)/10);const i=width-String(a).length+k-1;if(carry&&k>0)h[i]=String(carry);}row('h'+j+'-',h.join(''),'helpers',true);});rows.reverse();
row('a',String(a));row('b','×'+String(b).padStart(width-1,' '));rule();
if(digits.length===1){row('r',String(result),'digits',true,0,i=>['a'+i,'b'+(width-1),'h0-'+i]);}
else{const parts=digits.map((d,j)=>String(a*d).padStart(width-j,' ')+' '.repeat(j));let carry=0;const h=Array(width).fill(' ');for(let i=width-1;i>0;i--){carry=Math.floor((parts.reduce((s,p)=>s+Number(p[i]),0)+carry)/10);if(carry&&i-1>0)h[i-1]=String(carry);}row('sumh',h.join(''),'helpers',true);digits.forEach((d,j)=>row('p'+j+'-',String(a*d),'digits',true,j,i=>['a'+(i+j),'b'+(width-1-j),'h'+j+'-'+(i+j)]));rule();row('r',String(result),'digits',true,0,i=>digits.map((_,j)=>'p'+j+'-'+i).concat('sumh'+i));}
}else{
const ds=String(a);const q=String(result);row('r',q,'digits',true,0,i=>['a'+i]);rule();row('a',ds);row('b',': '+String(b));let rem=0;for(let j=0;j<ds.length;j++){const n=rem*10+Number(ds[j]),d=Math.floor(n/b);rem=n%b;if(j<ds.length-q.length)continue;const shift=ds.length-j-1;if(j>ds.length-q.length)row('n'+j+'-',String(n),'digits',true,shift);row('p'+j+'-',String(d*b),'digits',true,shift);rule();row('m'+j+'-',String(rem),'digits',true,shift);}
}
return {rows,expected,result};
}
