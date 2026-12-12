import {test} from 'node:test';
import assert from 'node:assert/strict';
import {retry} from '../framework/utilities/retry.js';
import {execute,AutomationError} from '../framework/exceptions/automation-error.js';
test('retry recovers transient failure',async()=>{let n=0;assert.equal(await retry(async()=>{if(++n===1)throw Error('transient');return 42;},()=>true),42);assert.equal(n,2);});
test('non transient failure is not retried',async()=>{let n=0;await assert.rejects(retry(async()=>{n++;throw Error('fatal');},()=>false));assert.equal(n,1);});
test('error retains cause',async()=>{const cause=Error('original');await assert.rejects(execute('test',async()=>{throw cause;}),(e:unknown)=>e instanceof AutomationError&&e.cause===cause);});
