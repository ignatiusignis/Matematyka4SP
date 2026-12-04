import katex from 'katex';import 'katex/dist/katex.min.css';import {useMemo} from 'react';
export default function Formula({latex}:{latex:string}){const html=useMemo(()=>katex.renderToString(latex,{throwOnError:false,displayMode:true,trust:false}),[latex]);return <div className="formula" dangerouslySetInnerHTML={{__html:html}}/>}
