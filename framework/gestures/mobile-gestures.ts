import {browser} from '@wdio/globals';
import {execute} from '../exceptions/automation-error.js';
export class MobileGestures {
 async drag(x:number,y:number,toX:number,toY:number,hold=500){
  await execute('drag',async()=>{await browser.action('pointer',{parameters:{pointerType:'touch'}}).move({x,y}).down().pause(hold).move({x:toX,y:toY,duration:500}).up().perform();});
 }
 async swipe(x:number,y:number,toX:number,toY:number){await this.drag(x,y,toX,toY,50);}
 async tap(x:number,y:number){await this.longPress(x,y,50);}
 async longPress(x:number,y:number,duration=800){await execute('long press',async()=>{await browser.action('pointer',{parameters:{pointerType:'touch'}}).move({x,y}).down().pause(duration).up().perform();});}
 async doubleTap(x:number,y:number){await execute('double tap',async()=>{await browser.action('pointer',{parameters:{pointerType:'touch'}}).move({x,y}).down().up().pause(80).down().up().perform();});}
 async scroll(direction:'up'|'down'|'left'|'right'){
 const {width,height}=await browser.getWindowSize();const x=Math.round(width/2),y=Math.round(height/2);
 const dx=direction==='left'?-1:direction==='right'?1:0,dy=direction==='up'?-1:direction==='down'?1:0;
 await this.swipe(x,y,Math.round(x+dx*width*.3),Math.round(y+dy*height*.3));
 }
 async pinch(x:number,y:number,start:number,end:number){
 const finger=(id:string,sign:number)=>({type:'pointer' as const,id,parameters:{pointerType:'touch' as const},actions:[{type:'pointerMove' as const,duration:0,x:x+sign*start,y},{type:'pointerDown' as const,button:0},{type:'pointerMove' as const,duration:500,x:x+sign*end,y},{type:'pointerUp' as const,button:0}]});
 await execute('multi-touch pinch',async()=>{try{await browser.performActions([finger('left',-1),finger('right',1)]);}finally{await browser.releaseActions();}});
 }
 async zoom(x:number,y:number){await this.pinch(x,y,30,100);}
 async native(command:string,args:Record<string,unknown>){return execute(command,async()=>browser.execute('mobile: '+command,args));}
}
