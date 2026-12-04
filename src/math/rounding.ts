export const units=[10,100,1000,10000,100000,1000000] as const;
export const names=['dziesiątek','setek','tysięcy','dziesiątek tysięcy','setek tysięcy','milionów'];
export function bounds(n:number,u:number){const lo=Math.floor(n/u)*u;return {lo,hi:lo+u,mid:lo+u/2}}
export function roundNatural(n:number,u:number){const {lo,hi,mid}=bounds(n,u);return n<mid?lo:hi}
export function roundingTask(level:number,unit?:number){const u=unit??units[Math.min(5,Math.floor(level/2))];const max=Math.min(100000000/u-1,Math.max(9,10**Math.min(5,1+Math.floor(level/2))-1));const lo=Math.floor(Math.random()*(max+1))*u;return {n:lo+Math.floor(Math.random()*u),u}}
