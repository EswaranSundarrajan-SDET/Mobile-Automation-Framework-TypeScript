import {mkdirSync,writeFileSync,readdirSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
export type StepRecord={name:string;status:'PASS'|'FAIL'|'SKIP';duration:number;error?:string;screenshot?:string;device:string};
const esc=(s:unknown)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function recordStep(run:string,step:StepRecord){const dir=join('reports',run,'steps');mkdirSync(dir,{recursive:true});writeFileSync(join(dir,randomUUID()+'.json'),JSON.stringify(step));}
export function renderReport(rows:StepRecord[]){
 const counts=['PASS','FAIL','SKIP'].map(s=>s+': '+rows.filter(r=>r.status===s).length).join(' | ');
 return '<!doctype html><meta charset="utf-8"><title>Mobile automation report</title><style>body{font:16px system-ui;margin:32px}table{border-collapse:collapse;width:100%}td,th{padding:10px;border:1px solid #ddd;text-align:left}img{max-width:240px} .FAIL{color:#b91c1c}.PASS{color:#166534}</style><h1>Mobile automation dashboard</h1><h2>'+esc(counts)+'</h2><p>Total step duration: '+rows.reduce((n,r)=>n+r.duration,0)+' ms</p><table><tr><th>Step</th><th>Device</th><th>Status</th><th>Duration (ms)</th><th>Error / screenshot</th></tr>'+rows.map(r=>'<tr><td>'+esc(r.name)+'</td><td>'+esc(r.device)+'</td><td class="'+r.status+'">'+r.status+'</td><td>'+r.duration+'</td><td>'+esc(r.error)+(r.screenshot&&/^[A-Za-z0-9+/=]+$/.test(r.screenshot)?'<br><img alt="Failure screenshot" src="data:image/png;base64,'+r.screenshot+'">':'')+'</td></tr>').join('')+'</table>';
}
export function finishReport(run:string,exitCode:number){const root=join('reports',run),dir=join(root,'steps');mkdirSync(dir,{recursive:true});const rows=readdirSync(dir).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(readFileSync(join(dir,f),'utf8')) as StepRecord);writeFileSync(join(root,'index.html'),renderReport(rows));writeFileSync(join(root,'summary.json'),JSON.stringify({run,exitCode,steps:rows.length,passed:rows.filter(r=>r.status==='PASS').length,failed:rows.filter(r=>r.status==='FAIL').length,skipped:rows.filter(r=>r.status==='SKIP').length},null,2));}
