import type { PowerKind } from '../levels/types';
import { DOUBLE_JUMP_RESCUE_UNLOCK } from './GameplayRules';

export const POWER_UP_INFO:Record<PowerKind,{icon:string;title:string;description:string}>={
 glide:{icon:'🪶',title:'Glide Feather',description:'Leslie floats more gently through open air, then falls normally when a platform is below.'},
 bubble:{icon:'🫧',title:'Bubble Shield',description:'A soft bubble protects Leslie from one thorny bump.'},
 spring:{icon:'🌸',title:'Spring Bloom',description:'The next jump gets a cheerful extra boost.'},
 call:{icon:'🎵',title:'Bird Call',description:'Nearby sleepy birds wake up and join your flock.'},
 calm:{icon:'🌊',title:'Tide Calm',description:'The rising sea slows down for a little while.'},
 rush:{icon:'💨',title:'Wing Rush',description:'Leslie gets a short burst of speed to help chain jumps.'},
 doubleJump:{icon:'🌼',title:'Double Bloom',description:`Rescue ${DOUBLE_JUMP_RESCUE_UNLOCK} birds to awaken this ability. Then tap again in midair for one extra hop, perfect for a long gap.`},
};
