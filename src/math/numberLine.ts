export type AxisMode='read'|'mark'|'scale'|'missing';
export const scales=[1,2,5,10,20,50,100,1000,10000,100000,1000000];
export function axisTask(level:number,mode:AxisMode){const step=scales[Math.min(scales.length-1,Math.floor(level/2))],start=level<4?0:step*(1+Math.floor(Math.random()*20)),index=2+Math.floor(Math.random()*5);return {start,step,index,mode}}
export const valueAt=(start:number,step:number,index:number)=>start+step*index;
export const snap=(x:number)=>Math.max(0,Math.min(8,Math.round((x-40)/65)));
