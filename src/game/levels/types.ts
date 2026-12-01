export type PowerKind = 'glide'|'bubble'|'spring'|'call'|'calm'|'rush'|'doubleJump';
export interface PlatformDef { id:string; x:number; y:number; width:number; kind?:'solid'|'crumble'|'checkpoint'|'sanctuary'; requires?:'chargedJump'|'doubleJump'; }
export interface BirdDef { id:string; x:number; y:number; color:number; }
export interface PowerDef { id:string; x:number; y:number; kind:PowerKind; }
export interface LevelDef { id:number; title:string; width:number; height:number; start:{x:number;y:number}; platforms:PlatformDef[]; birds:BirdDef[]; hazards:{x:number;y:number;width:number}[]; powers:PowerDef[]; tideStart:number; tideSpeed:number; }
export const PLATFORM_SIZE_MULTIPLIER=1.2;
/** Enlarge every ledge while carrying later landmarks along to preserve the designed gaps. */
export function enlargePlatformLayout(level:LevelDef,factor=PLATFORM_SIZE_MULTIPLIER):LevelDef {
 let accumulatedGrowth=0;
 const platforms=level.platforms.map(platform=>{const next={...platform,x:platform.x+accumulatedGrowth,width:Math.round(platform.width*factor)};accumulatedGrowth+=next.width-platform.width;return next;});
 const offsetFor=(x:number)=>level.platforms.reduce((offset,platform)=>offset+(platform.x+platform.width<=x?Math.round(platform.width*factor)-platform.width:0),0);
 return{...level,width:level.width+accumulatedGrowth,platforms,birds:level.birds.map(bird=>({...bird,x:bird.x+offsetFor(bird.x)})),hazards:level.hazards.map(hazard=>({...hazard,x:hazard.x+offsetFor(hazard.x)})),powers:level.powers.map(power=>({...power,x:power.x+offsetFor(power.x)}))};
}
