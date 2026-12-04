import {useState} from 'react';import {written,type Operation} from '../math/written';import {WrittenGrid} from './WrittenGrid';import {NumericPad} from './NumericPad';
export function WrittenExercise({op,a,b,learning=true}:{op:Operation;a:number;b:number;learning?:boolean}){
const model=written(op,a,b);const [values,setValues]=useState<Record<string,string>>({}),[active,setActive]=useState(''),[message,setMessage]=useState('');
const cells=model.rows.flatMap(r=>r.cells).filter(c=>c.editable);const selected=active||cells[0]?.id||'';
function enter(v:string){if(!selected)return;setValues(old=>({...old,[selected]:v}));setMessage('');}
return <section className="exercise" onKeyDown={e=>{if(/^\d$/.test(e.key)){e.preventDefault();enter(e.key)}else if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();enter('')}}}><WrittenGrid rows={model.rows} values={values} active={selected} onFocus={setActive} learning={learning}/><NumericPad onDigit={enter} onDelete={()=>enter('')}/><button onClick={()=>{const bad=Object.keys(model.expected).find(k=>values[k]!==model.expected[k]);setMessage(bad?'Sprawdź obliczenia i zapis cyfr. Spróbuj samodzielnie odnaleźć błąd.':'Poprawnie!');}}>Sprawdź zapis</button><p role="status">{message}</p></section>
}
