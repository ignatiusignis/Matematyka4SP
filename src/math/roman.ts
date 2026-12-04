const pairs:[number,string][]=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
export function roman(n:number){if(!Number.isInteger(n)||n<1||n>3999)throw new RangeError('1–3999');let s='';for(const [v,c] of pairs)while(n>=v){s+=c;n-=v}return s}
export function arabic(s:string){let n=0;const input=s.trim().toUpperCase();let rest=input;for(const [v,c] of pairs)while(rest.startsWith(c)){n+=v;rest=rest.slice(c.length)}return !rest&&n>=1&&n<=3999&&roman(n)===input?n:null}
export function romanTask(level:number){const max=[10,39,99,399,999,3999][Math.min(5,Math.floor(level/2))];return 1+Math.floor(Math.random()*max)}
