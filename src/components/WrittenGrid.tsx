export type GridCell={id:string;digit?:string;editable?:boolean;selectable?:boolean;crossed?:boolean;related?:string[];label?:string};
export type GridRow={kind:'digits'|'helpers'|'rule';cells:GridCell[]};
export function WrittenGrid({rows,values,active,onFocus,learning,locked=false}:{rows:GridRow[];values:Record<string,string>;active:string;onFocus:(id:string)=>void;learning:boolean;locked?:boolean}){
const selected=rows.flatMap(r=>r.cells).find(c=>c.id===active);
const related=new Set(learning?selected?.related??[]:[]);
const width=Math.max(...rows.map(r=>r.cells.length));
return <div className="written-scroll"><div className="written-grid" style={{gridTemplateColumns:'repeat('+width+', var(--digit-size))'}}>{rows.map((r,i)=>r.kind==='rule'?<div key={i} className="written-rule" style={{gridColumn:'1 / -1'}}/>:r.cells.map(c=>{const cls='written-cell '+(r.kind==='helpers'?'helper ':'')+(related.has(c.id)?'related ':'')+(active===c.id?'selected ':'');const label=c.label??c.id;return (c.editable||c.selectable)?<button type="button" id={'written-'+c.id} key={c.id} className={cls+' written-entry'+(c.crossed?' written-crossed':'')} aria-label={label+', '+(values[c.id]||'pusta')} aria-pressed={active===c.id} disabled={locked} onFocus={()=>onFocus(c.id)} onClick={()=>onFocus(c.id)}>{c.editable?(values[c.id]??''):c.digit}</button>:<div key={c.id} className={cls}>{c.digit}</div>}))}</div></div>
}
