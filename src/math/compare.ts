export const sign=(a:number,b:number)=>a<b?'<':a>b?'>':'=';
export function swap<T>(a:T[],i:number,j:number){const b=[...a];[b[i],b[j]]=[b[j],b[i]];return b}
export function ordered(a:number[],descending=false){return a.every((v,i)=>i===0||(descending?a[i-1]>=v:a[i-1]<=v))}
export function numbers(level:number,count:number){const len=Math.min(8,2+Math.floor(level/2)),lo=10**(len-1),hi=10**len-1;const a=new Set<number>();while(a.size<count)a.add(level>=14&&a.size===0&&Math.random()<.2?100000000:lo+Math.floor(Math.random()*(hi-lo+1)));const out=[...a];return ordered(out)||ordered(out,true)?swap(out,0,1):out}
export function pair(level:number,same:boolean){const [a,b]=numbers(level,2);const p:[number,number]=[a,Math.random()<.15?a:same?b:Math.floor(b/10)];return Math.random()<.5?p:[p[1],p[0]] as [number,number]}

export function nearestSlot(slots:readonly {left:number;top:number;width:number;height:number}[],x:number,y:number,current:number){const distances=slots.map(r=>Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2));let best=current;for(let i=0;i<distances.length;i++)if(distances[i]+12< (distances[best]??Infinity))best=i;return best}
