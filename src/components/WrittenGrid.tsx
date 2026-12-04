import type {ReactNode} from 'react';
export type GridCell={id:string;digit?:string;editable?:boolean;related?:string[];label?:string};
export type GridRow={kind:'digits'|'helpers'|'rule';cells:GridCell[]};
export function WrittenGrid({rows,values,active,onFocus,onChange,learning,locked=false}:{rows:GridRow[];values:Record<string,string>;active:string;onFocus:(id:string)=>void;onChange:(id:string,v:string)=>void;learning:boolean;locked?:boolean}){
const selected=rows.flatMap(r=>r.cells).find(c=>c.id===active);
const related=learning?selected?.related??[]:[];
const width=Math.max(...rows.map(r=>r.cells.length));
return <div className="written-scroll"><div className="written-grid" style={{gridTemplateColumns:'repeat('+width+', var(--digit-size))'}}>{rows.map((r,i)=>r.kind==='rule'?<div key={i} className="written-rule" style={{gridColumn:'1 / -1'}}/>:r.cells.map(c=>{const cls='written-cell '+(r.kind==='helpers'?'helper ':'')+(related.includes(c.id)?'related ':'')+(active===c.id?'selected ':'');const label=c.label??c.id;return c.editable?<div key={c.id} className={cls}><input aria-label={label} inputMode="numeric" maxLength={1} disabled={locked} value={values[c.id]??''} onFocus={()=>onFocus(c.id)} onChange={e=>onChange(c.id,e.target.value.replace(/[^0-9]/g,'').slice(-1))}/></div>:<div key={c.id} className={cls} aria-label={c.digit?label+': '+c.digit:undefined}>{c.digit}</div>}))}</div></div>
}
