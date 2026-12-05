export function cubeCount(n:number,layers:number){return n*n*layers}
export function powerTask(exp:2|3,random=Math.random,max=exp===2?10:5){const n=2+Math.floor(random()*(max-1));return {n,exp,answer:n**exp}}
