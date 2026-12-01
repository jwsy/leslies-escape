import atlas from '../characters/leslieFrames.json';

export interface ParadePose { xPercent:number; facing:1|-1; }
export interface ParadeSpriteFrame { bodyFrame:number; headFrame:number; x:number; y:number; angle:number; }
export function showFinalParade(levelId:number){return levelId>=3;}

/** Completion portraits compose the separate head artwork over each body pose. */
export function paradeSpriteFrame(index:number):ParadeSpriteFrame {
 const pose=atlas.poses.run[index%atlas.poses.run.length]!;
 return{bodyFrame:pose.frame,headFrame:atlas.heads.happy,x:pose.x,y:pose.y,angle:pose.angle};
}

/** Smoothly patrol from one edge of the ending screen to the other. */
export function paradePose(elapsedMs:number,travelMs=3600,insetPercent=9):ParadePose {
 const cycle=(elapsedMs%(travelMs*2))/(travelMs*2);
 const eased=(value:number)=>{const t=value<.5?value*2:(1-value)*2;return t*t*(3-2*t);};
 if(cycle<.5)return{xPercent:insetPercent+(100-insetPercent*2)*eased(cycle),facing:1};
 return{xPercent:insetPercent+(100-insetPercent*2)*eased(cycle),facing:-1};
}
