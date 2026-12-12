export class AutomationError extends Error {
 constructor(public readonly operation:string,cause:unknown){super('Mobile operation failed: '+operation,{cause});this.name='AutomationError';}
}
export async function execute<T>(operation:string,action:()=>Promise<T>):Promise<T>{
 try{return await action();}catch(error){throw new AutomationError(operation,error);}
}
