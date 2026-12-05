export const palettes=[["neutral","Neutralny","#ffffff","#292d32"],["cream","Kremowy","#fff6dd","#353126"],["blue","Błękitny","#eaf3fa","#263440"],["sage","Szałwiowy","#edf5e9","#29382e"],["lavender","Lawendowy","#f0eafa","#332d40"],["peach","Brzoskwiniowy","#faeee4","#3d3029"],["rose","Pudrowy róż","#f8eaf0","#3b2d35"],["mint","Miętowy","#e6f4f0","#263b36"]] as const;
export type Tone=typeof palettes[number][0];
export type Appearance={dark:boolean;size:number;tone:Tone};
export const defaults:Appearance={dark:false,size:18,tone:'cream'};
export const storageKey='panignacy.math4.appearance.v1';
export function parseAppearance(raw:string|null):Appearance{try{const v=JSON.parse(raw??'null');return {dark:typeof v?.dark==='boolean'?v.dark:defaults.dark,size:typeof v?.size==='number'&&Number.isFinite(v.size)?Math.max(16,Math.min(26,v.size)):defaults.size,tone:palettes.some(p=>p[0]===v?.tone)?v.tone:defaults.tone}}catch{return {...defaults}}}
export function loadAppearance(){try{return parseAppearance(localStorage.getItem(storageKey))}catch{return {...defaults}}}
export function saveAppearance(v:Appearance){try{localStorage.setItem(storageKey,JSON.stringify(v))}catch{/* preferences remain usable without storage */}}
