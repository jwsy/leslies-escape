export interface ViewportRect {left:number;top:number;width:number;height:number;scale:number;}

/** Compute a centered, un-cropped 16:9 game surface for any device orientation. */
export function fitGameViewport(viewWidth:number,viewHeight:number,gameWidth=960,gameHeight=540):ViewportRect{
 const scale=Math.max(0,Math.min(viewWidth/gameWidth,viewHeight/gameHeight));
 const width=gameWidth*scale,height=gameHeight*scale;
 return{left:(viewWidth-width)/2,top:(viewHeight-height)/2,width,height,scale};
}
