export function borrowHistory(a:number,b:number):string[][]{
const d=String(a).split('').reverse().map(Number),h=d.map(()=>[] as string[]);const bd=String(b).split('').reverse().map(Number);
for(let p=0;p<d.length;p++){if(d[p]<(bd[p]??0)){let q=p+1;while(q<d.length&&d[q]===0)q++;if(q===d.length)throw new RangeError('Ujemny wynik');d[q]--;h[q].push(String(d[q]));for(let k=q-1;k>p;k--){d[k]=9;h[k].push('10','9')}d[p]+=10;h[p].push(String(d[p]));}}
return h.reverse();
}
export function validHistory(actual:string[],expected:string[]){return actual.join(',')===expected.join(',')||(expected.join(',')==='10,9'&&actual.join(',')==='9')}
