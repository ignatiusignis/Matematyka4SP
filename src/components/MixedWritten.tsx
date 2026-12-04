import {useState} from 'react';
import {WrittenExercise} from './WrittenExercise';
import {Division} from './Division';
import {ZeroMul} from './Multiplication';
import {generateAddition} from '../math/additionPractice';
import {generateSub} from './Subtraction';
import {generateMul} from '../math/multiplication';
import {generateDiv} from '../math/division';
import type {Operation} from '../math/written';
const ops:Operation[]=['add','sub','mul','div'];
function task(previous?:Operation){const choices=ops.filter(op=>op!==previous),op=choices[Math.floor(Math.random()*choices.length)],zero=op==='mul'&&Math.random()<.25;const [a,b]=op==='add'?generateAddition('mixed'):op==='sub'?generateSub('mixed'):op==='mul'?generateMul(zero?'zeros':Math.random()<.5?'carry':'double'):generateDiv((['plain','remainder','zero'] as const)[Math.floor(Math.random()*3)]);return {op,a,b,zero}}
export default function MixedWritten(){const [t,setT]=useState(()=>task()),[i,setI]=useState(0);return <section><p>Oblicz działanie. Gdy skończysz, wybierz kolejne zadanie.</p><button onClick={()=>{setT(task(t.op));setI(n=>n+1)}}>Kolejne zadanie</button>{t.op==='div'?<Division key={i} a={t.a} b={t.b}/>:t.zero?<ZeroMul key={i} a={t.a} b={t.b}/>:<WrittenExercise key={i} op={t.op} a={t.a} b={t.b}/>}</section>}
