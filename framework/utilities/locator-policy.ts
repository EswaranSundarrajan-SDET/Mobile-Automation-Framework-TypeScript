// Explicit, reviewed fallbacks only: never silently select a similar unrelated control.
export function validateLocators(selectors:string[]):string[]{if(!selectors.length||selectors.some(s=>!s.trim()))throw Error('Non-empty locators required');return [...new Set(selectors)];}
