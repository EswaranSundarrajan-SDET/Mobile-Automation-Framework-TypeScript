import {readFileSync} from 'node:fs';
export function loadData<T>(path:string):T{return JSON.parse(readFileSync(path,'utf8')) as T;}
