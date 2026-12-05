export function cubeCount(n:number,layers:number){return n*n*layers}
export function powerTask(exp:2|3,random=Math.random){const n=2+Math.floor(random()*4);return {n,exp,answer:n**exp}}
