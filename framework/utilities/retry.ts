// Retry only read-only or explicitly idempotent operations.
export async function retry<T>(action:()=>Promise<T>,isTransient:(error:unknown)=>boolean,attempts=3):Promise<T>{
 if(!Number.isInteger(attempts)||attempts<1)throw new Error('Invalid attempt count');
 for(let i=1;;i++){try{return await action();}catch(error){if(i>=attempts||!isTransient(error))throw error;await new Promise(resolve=>setTimeout(resolve,200*i));}}
}
