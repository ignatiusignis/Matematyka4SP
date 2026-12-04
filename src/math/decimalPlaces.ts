export const names=['jedności','dziesiątek','setek','tysięcy','dziesiątek tysięcy','setek tysięcy','milionów','dziesiątek milionów','setek milionów'];
export const digitAt=(n:number,p:number)=>Math.floor(n/10**p)%10;
export const format=(n:number)=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
export const LIMIT=100_000_000;
export function visibleDigit(n:number,p:number){return p>=String(n).length?'':String(digitAt(n,p))}
export function placeTask(max:number,step=0){const len=Math.min(max,9,3+Math.floor(step/2)),lo=len===9?10_000_000:10**(len-1),hi=Math.min(LIMIT,10**len-1),n=lo+Math.floor(Math.random()*(hi-lo+1)),p=Math.floor(Math.random()*String(n).length);return {n,p}}
