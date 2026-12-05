import {describe,it,expect} from 'vitest';
import {chapters} from '../courses/grade4';
import {mentalTask} from './mental';
import {differenceTask} from './difference';
import {groupFactors} from './mentalMul';
import {powerTask} from './powers';
import {task as division} from './mentalDiv';
import {task as remainder,valid} from './remainder';
import {ratioTask,ratioOperation,validRatioOperation} from './ratio';
import {task as precedence,solve} from './precedence';
describe('Dział 2 – regresja',()=>{
it('nawigacja umiejętności',()=>{const c=chapters.find(c=>c.id==='operations')!;expect(c.lessons.length).toBe(10);for(const l of c.lessons){let prev=-1;for(const s of l.skills??[]){expect(s.start).toBeGreaterThan(prev);expect(s.start).toBeLessThan(l.blocks.length);prev=s.start}}});
it('generatory i naturalne wyniki',()=>{for(let i=0;i<500;i++){expect(mentalTask('mixed',i%6).answer).toBeGreaterThanOrEqual(0);expect(differenceTask('difference').answer).toBeGreaterThan(1);const [a,b,c]=groupFactors();expect(new Set([a,b,c]).size).toBe(3);expect([10,100]).toContain(a*c);expect(powerTask(2).n).toBeLessThanOrEqual(10);expect(powerTask(3).n).toBeLessThanOrEqual(5);for(const m of ['basic','inverse','special','zero','ten','trailing','split','life'] as const){const t=division(m,i);expect(t.b).toBeGreaterThan(0);expect(Number.isInteger(t.answer)).toBe(true)}const t=remainder(i);expect(valid(t.a,t.b,t.q,t.r)).toBe(true);const q=ratioTask('mixed',i);const [x,o,y]=ratioOperation(q);expect(validRatioOperation(q,String(x),o,String(y))).toBe(true);for(const m of ['same','different','brackets','powers','mixed'] as const){const rows=solve(precedence(m,i));expect(rows[rows.length-1]).toHaveLength(1)}}});
});