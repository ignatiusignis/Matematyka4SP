export const names=['jedności','dziesiątek','setek','tysięcy','dziesiątek tysięcy','setek tysięcy','milionów','dziesiątek milionów','setek milionów'];
export const digitAt=(n:number,p:number)=>Math.floor(n/10**p)%10;
export const format=(n:number)=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
export function placeTask(max:number){const len=2+Math.floor(Math.random()*(max-1)),n=10**(len-1)+Math.floor(Math.random()*9*10**(len-1)),p=Math.floor(Math.random()*len);return {n,p}}
