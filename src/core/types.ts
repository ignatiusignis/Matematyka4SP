export type Block = {kind:'text';text:string}|{kind:'math';latex:string}|{kind:'addition';a:number;b:number;guided:boolean}|{kind:'answer';prompt:string;answer:number};
export interface Lesson {id:string;title:string;goal:string;prerequisites:string;blocks:Block[]}
export interface Chapter {id:string;title:string;lessons:Lesson[]}