import {Given,Then} from '@wdio/cucumber-framework';
import {strict as assert} from 'node:assert';
import {ExamplePage} from '../pages/example-page.js';
import {loadData} from '../../framework/utilities/test-data-helper.js';
const data=loadData<{url:string;heading:string}>('automation-tests/test-data/browser.json');
Given('I open the example website',async()=>{await new ExamplePage().open(data.url);});
Then('the page heading is Example Domain',async()=>{assert.equal(await new ExamplePage().heading(),data.heading);});
