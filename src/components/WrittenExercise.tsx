import {useState} from 'react';import {written,type Operation} from '../math/written';import {WrittenGrid} from './WrittenGrid';
export function WrittenExercise({op,a,b,learning=true}:{op:Operation;a:number;b:number;learning?:boolean}){
const model=written(op,a,b);const [values,setValues]=useState<Record<string,string>>({}),[active,setActive]=useState(''),[message,setMessage]=useState('');
return <section className="exercise"><WrittenGrid rows={model.rows} values={values} active={active} onFocus={setActive} onChange={(id,v)=>{setValues(old=>({...old,[id]:v}));setMessage('');}} learning={learning}/><button onClick={()=>{const bad=Object.keys(model.expected).find(k=>values[k]!==model.expected[k]);setMessage(bad?'Sprawdź obliczenia i zapis cyfr. Spróbuj samodzielnie odnaleźć błąd.':'Poprawnie!');}}>Sprawdź zapis</button><p role="status">{message}</p></section>
}
