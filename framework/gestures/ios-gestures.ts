import {DeviceActions} from '../actions/device-actions.js';
export class IOSGestures extends DeviceActions {
 tap(x:number,y:number){return this.command('tap',{x,y});}
 doubleTap(x:number,y:number){return this.command('doubleTap',{x,y});}
 longPress(x:number,y:number,duration=1){return this.command('touchAndHold',{x,y,duration});}
 drag(fromX:number,fromY:number,toX:number,toY:number,duration=1){return this.command('dragFromToForDuration',{fromX,fromY,toX,toY,duration});}
 swipe(direction:string){return this.command('swipe',{direction});}
 scroll(direction:string){return this.command('scroll',{direction});}
 pinch(scale:number,velocity:number){return this.command('pinch',{scale,velocity});}
}
