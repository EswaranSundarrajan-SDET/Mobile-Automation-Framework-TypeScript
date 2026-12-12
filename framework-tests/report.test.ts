import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renderReport} from '../framework/reporting/run-report.js';
import {validateLocators} from '../framework/utilities/locator-policy.js';
test('report escapes untrusted content',()=>{const html=renderReport([{name:'<script>',status:'FAIL',duration:10,device:'Android',error:'<bad>',screenshot:'YWJj'}]);assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('<script>'));assert.ok(html.includes('data:image/png;base64,YWJj'));assert.ok(html.includes('FAIL: 1'));});
test('locator policy rejects empty values',()=>{assert.throws(()=>validateLocators(['']));assert.deepEqual(validateLocators(['~a','~a','~b']),['~a','~b']);});
