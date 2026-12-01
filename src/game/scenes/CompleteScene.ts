import Phaser from 'phaser';
import atlas from '../characters/leslieFrames.json';
import { paradePose, paradeSpriteFrame, showFinalParade } from '../systems/ParadeMotion';

const BIRD_COLORS=['#f2a7a0','#91c6dd','#d9a9d7','#f2c46c','#9dcead','#f5b7d0','#a8d0ce','#c4afe2'];

export class CompleteScene extends Phaser.Scene {
  private parade:HTMLElement|null=null;
  private bunny:HTMLElement|null=null;
  private body:HTMLElement|null=null;
  private head:HTMLElement|null=null;
  private elapsed=0;
  private frameClock=0;
  private frameIndex=0;
  private reducedMotion=false;
  private paradeEnabled=false;

  constructor(){super('complete')}

  create(data:{count:number;total:number;levelId:number;title:string}){
    document.getElementById('complete-title')!.textContent=data.levelId===3?'The Flock Is Home':`${data.title} Complete!`;
    document.getElementById('complete-copy')!.textContent=data.levelId===3?`Leslie brought ${data.count} of ${data.total} sky birds to the mountaintop sanctuary. The whole flock is safe together!`:`Leslie and ${data.count} of ${data.total} little birds made it through ${data.title}. A new path is waiting above.`;
    document.getElementById('next-level')?.classList.toggle('hidden',data.levelId>=3);
    document.getElementById('replay')!.textContent=data.levelId>=3?'Play Again':'Replay This Level';
    this.reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('reduced-motion');
    this.paradeEnabled=showFinalParade(data.levelId);
    document.getElementById('complete')?.classList.toggle('complete--finale',this.paradeEnabled);
    document.getElementById('completion-parade')?.classList.toggle('hidden',!this.paradeEnabled);
    this.parade=this.paradeEnabled?document.getElementById('parade-group'):null;
    this.bunny=this.paradeEnabled?document.getElementById('parade-bunny'):null;
    this.body=document.getElementById('parade-body');
    this.head=document.getElementById('parade-head');
    const flock=document.getElementById('parade-flock')!;
    const confetti=document.getElementById('completion-confetti')!;
    flock.replaceChildren();
    confetti.replaceChildren();
    const birdCount=Math.max(0,Math.min(data.count,12));
    for(let i=0;this.paradeEnabled&&i<birdCount;i++){
      const bird=document.createElement('span');bird.className='parade-bird';
      bird.style.left=`${4+i*22}px`;bird.style.top=`${i%2===0?13:32}px`;bird.style.setProperty('--bird-color',BIRD_COLORS[i%BIRD_COLORS.length]!);
      bird.setAttribute('aria-hidden','true');
      bird.innerHTML='<svg viewBox="0 0 32 28" focusable="false"><ellipse cx="14" cy="17" rx="11" ry="8" fill="var(--bird-color)"/><circle cx="22" cy="10" r="7" fill="var(--bird-color)"/><circle cx="24" cy="9" r="3.5" fill="#fff8eb"/><circle cx="25" cy="9" r="1.35" fill="#514454"/><path d="m28 11 4 2-4 2z" fill="#f2bd7e"/><ellipse class="parade-wing" cx="12" cy="16" rx="6" ry="3" fill="#fffdf7" opacity=".72"/><path d="M10 24v2m6-2v2" stroke="#e5a98d" stroke-width="1.5" stroke-linecap="round"/></svg>';
      flock.append(bird);
    }
    if(this.bunny){
      const displayCell=76;
      const spriteUrl=`url("${import.meta.env.BASE_URL}sprites/leslie.png")`;
      this.bunny.style.width='1px';this.bunny.style.height='1px';
      for(const part of [this.body,this.head])if(part){part.style.width=`${displayCell}px`;part.style.height=`${displayCell}px`;part.style.backgroundImage=spriteUrl;part.style.backgroundSize=`${displayCell*8}px ${displayCell*7}px`;}
      this.setRunFrame(0);
    }
    if(!this.reducedMotion){
      const colors=['#f7a9c4','#f7d58b','#a9d6bd','#b9b3e2','#8fd4dc','#f4b88a'];
      for(let i=0;i<48;i++){
        const piece=document.createElement('i');piece.className='powerup-confetti-piece completion-confetti-piece';
        piece.style.setProperty('--start-x',`${Math.random()*100}%`);piece.style.setProperty('--start-y',`${-10-Math.random()*80}%`);
        piece.style.setProperty('--drift-x',`${(Math.random()-.5)*260}px`);piece.style.setProperty('--drift-y',`${window.innerHeight+100}px`);
        piece.style.setProperty('--spin',`${180+Math.random()*720}deg`);piece.style.setProperty('--delay',`${Math.random()*3600}ms`);
        piece.style.setProperty('--duration',`${3200+Math.random()*1800}ms`);piece.style.setProperty('--confetti-color',colors[i%colors.length]!);
        confetti.append(piece);
      }
    }
    this.elapsed=0;this.frameClock=0;this.frameIndex=0;
    document.getElementById('complete')?.classList.remove('hidden');
  }

  private setRunFrame(index:number){
    if(!this.body||!this.head)return;
    const frame=paradeSpriteFrame(index);
    const cell=76,scale=cell/atlas.cell;
    this.body.style.backgroundPosition=`${-(frame.bodyFrame%8)*cell}px ${-Math.floor(frame.bodyFrame/8)*cell}px`;
    this.head.style.backgroundPosition=`${-(frame.headFrame%8)*cell}px ${-Math.floor(frame.headFrame/8)*cell}px`;
    this.head.style.left=`${frame.x*scale-cell/2}px`;
    this.head.style.top=`${frame.y*scale-cell*.625}px`;
    this.head.style.transform=`rotate(${frame.angle}deg)`;
  }

  update(_time:number,delta:number){
    if(!this.paradeEnabled||!this.parade)return;
    if(this.reducedMotion){this.parade.style.left='50%';this.parade.style.transform='translateX(-50%)';return;}
    this.elapsed+=delta;this.frameClock+=delta;
    const pose=paradePose(this.elapsed);
    this.parade.style.left=`${pose.xPercent}%`;
    this.parade.style.transform=`translateX(-50%) scaleX(${pose.facing})`;
    if(this.frameClock>=82){this.frameClock%=82;this.frameIndex=(this.frameIndex+1)%atlas.poses.run.length;this.setRunFrame(this.frameIndex);}
  }
}
