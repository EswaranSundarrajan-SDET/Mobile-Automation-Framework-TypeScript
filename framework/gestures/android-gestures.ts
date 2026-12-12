import {DeviceActions} from '../actions/device-actions.js';
export class AndroidGestures extends DeviceActions {
 tap(x:number,y:number){return this.command('clickGesture',{x,y});}
 doubleTap(x:number,y:number){return this.command('doubleClickGesture',{x,y});}
 longPress(x:number,y:number,duration=800){return this.command('longClickGesture',{x,y,duration});}
 drag(startX:number,startY:number,endX:number,endY:number){return this.command('dragGesture',{startX,startY,endX,endY});}
 swipe(area:{left:number;top:number;width:number;height:number},direction:string,percent=.75){return this.command('swipeGesture',{...area,direction,percent});}
 scroll(area:{left:number;top:number;width:number;height:number},direction:string,percent=.75){return this.command('scrollGesture',{...area,direction,percent});}
 pinch(area:{left:number;top:number;width:number;height:number},out=false,percent=.75){return this.command(out?'pinchOpenGesture':'pinchCloseGesture',{...area,percent});}
}
