import {lazy,Suspense,useState} from 'react';
const WrittenExercise=lazy(()=>import('./WrittenExercise').then(m=>({default:m.WrittenExercise})));
const Addition=lazy(()=>import('./Addition').then(m=>({default:m.Addition})));
const AdditionPractice=lazy(()=>import('./AdditionPractice'));
const PlaceValueDemo=lazy(()=>import('./PlaceValueDemo'));
const SumDemo=lazy(()=>import('./PlaceValueDemo').then(m=>({default:m.SumDemo})));
const Formula=lazy(()=>import('./Formula'));
import type {Block} from '../core/types';
function Answer({prompt,answer}:{prompt:string;answer:number}){const [v,setV]=useState(''),[msg,setMsg]=useState('');return <form onSubmit={e=>{e.preventDefault();setMsg(/^\d+$/.test(v.trim())&&Number(v)===answer?'Poprawnie!':'Sprawdź obliczenia.');}}><label>{prompt}<input inputMode="numeric" value={v} onChange={e=>{setV(e.target.value);setMsg('');}}/></label><button>Sprawdź</button><p role="status">{msg}</p></form>}
export function RenderBlock({block}:{block:Block}){return <Suspense fallback={<p role="status">Ładowanie ćwiczenia…</p>}><BlockContent block={block}/></Suspense>}
function BlockContent({block}:{block:Block}){switch(block.kind){case 'sumDemo':return <SumDemo {...block}/>;case 'placeValue':return <PlaceValueDemo stage={block.stage}/>;case 'additionPractice':return <AdditionPractice {...block}/>;case 'written':return <WrittenExercise key={block.op+'-'+block.a+'-'+block.b} {...block}/>;case 'text':return <p>{block.text}</p>;case 'math':return <Formula latex={block.latex}/>;case 'addition':return <Addition {...block}/>;case 'answer':return <Answer {...block}/>;}}