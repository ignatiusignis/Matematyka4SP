export type Skill='plain'|'single'|'multiple'|'mixed';
const cache=new Map<Skill,[number,number][]>();
function buildPool(skill:Skill){const pool:[number,number][]=[];for(let a=123;a<=987;a+=7)for(let b=112;b<=987;b+=11){let carry=0,count=0;for(let x=a,y=b;x||y;x=Math.floor(x/10),y=Math.floor(y/10)){carry=Math.floor((x%10+y%10+carry)/10);count+=carry;}if(skill==='plain'?count===0:skill==='single'?count===1:skill==='multiple'?count>=2:true)pool.push([a,b]);}return pool;}
export function generateAddition(skill:Skill,previous?:[number,number]):[number,number]{let pool=cache.get(skill);if(!pool){pool=buildPool(skill);cache.set(skill,pool)}let i=Math.floor(Math.random()*pool.length);if(previous&&pool[i][0]===previous[0]&&pool[i][1]===previous[1])i=(i+1)%pool.length;return [...pool[i]];}
