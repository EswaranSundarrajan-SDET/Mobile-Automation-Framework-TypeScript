import WDIOReporter from '@wdio/reporter';
import {mkdirSync,writeFileSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
const escape = (s:unknown) => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
// Each worker writes its own Extent-style HTML report.
export default class HtmlReporter extends WDIOReporter {
 private rows:string[]=[];
 onTestPass(test:any){this.record(test,'PASS');}
 onTestFail(test:any){this.record(test,'FAIL');}
 onTestSkip(test:any){this.record(test,'SKIP');}
 private record(test:any,status:string){this.rows.push('<tr><td>'+escape(test.title)+'</td><td>'+status+'</td><td>'+escape(test.error?.message)+'</td></tr>');}
 onRunnerEnd(){mkdirSync('reports',{recursive:true});writeFileSync('reports/report-'+randomUUID()+'.html','<!doctype html><meta charset="utf-8"><title>Mobile execution</title><h1>Mobile execution report</h1><table border="1"><tr><th>Test / step</th><th>Status</th><th>Error</th></tr>'+this.rows.join('')+'</table>');}
}
