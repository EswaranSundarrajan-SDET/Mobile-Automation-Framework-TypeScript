import {Given,Then} from '@wdio/cucumber-framework';
import {strict as assert} from 'node:assert';
import {ExamplePage} from '../pages/example-page.js';
Given('I open the example website',async()=>{await new ExamplePage().open();});
Then('the page heading is Example Domain',async()=>{assert.equal(await new ExamplePage().heading(),'Example Domain');});
