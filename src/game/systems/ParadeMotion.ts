export interface ParadePose { xPercent:number; facing:1|-1; }

/** Smoothly patrol from one edge of the ending screen to the other. */
export function paradePose(elapsedMs:number,travelMs=3600,insetPercent=9):ParadePose {
 const cycle=(elapsedMs%(travelMs*2))/(travelMs*2);
 const eased=(value:number)=>{const t=value<.5?value*2:(1-value)*2;return t*t*(3-2*t);};
 if(cycle<.5)return{xPercent:insetPercent+(100-insetPercent*2)*eased(cycle),facing:1};
 return{xPercent:insetPercent+(100-insetPercent*2)*eased(cycle),facing:-1};
}
