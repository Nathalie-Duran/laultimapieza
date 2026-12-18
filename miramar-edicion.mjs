import {createHash,randomBytes} from 'node:crypto';
import {nights} from './web/miramar/aventura.js';
import {sesiones} from './web/miramar/sesiones.js';
import {archive as initial} from './miramar-archivo.mjs';
let archive=initial;


export let available=!!archive;
export let lastLetter=archive?.final;
export function activate(data){
 if(available)return;
 archive=data;
 nights.splice(0,nights.length,...data.nights);
 sesiones.splice(0,sesiones.length,...data.sesiones);
 lastLetter=data.final;
 available=true;
}
const finalKey=randomBytes(24).toString('base64url');
export const validFinal=url=>available&&url.searchParams.get('final')===finalKey;

// Compare a scoped fingerprint. No plain answer list, hint or partial match
// is returned. Sorting is meaningful only for unordered sets of evidence.
export function mark(index,role,type,picks){
 const values=type==='multi'?[...picks].sort((a,b)=>a-b):picks;
 return createHash('sha256').update(JSON.stringify([archive.domain,index,role,type,values])).digest('base64url');
}
export function verifyMove(index,role,picks){
 if(!available||!Array.isArray(picks)||!picks.length||picks.length>32||!['a','b'].includes(role))return false;
 if(!picks.every(v=>Number.isSafeInteger(v)||typeof v==='string'&&v.length<=24))return false;
 const step=nights[Math.floor(index/6)]?.steps[index%6];
 if(!step)return false;
 const type=index?step[role].type:'postal';
 return archive.marks[index][role].includes(mark(index,role,type,picks));
}

// A pair sees only its own desk. Earlier pages remain readable in the
// diary, with no future scenes, opposite desk or editorial material.
export function openLetters(index,phase,role,from=0,history={}){
 const chapters=[];
 for(let k=from;k<=Math.floor(index/6);k++){
  const n=nights[k],s=sesiones[k],steps=[],pages=[];
  for(let j=0;j<6&&6*k+j<=index;j++){
   const i=6*k+j,active=i===index,solved=!active||phase!=='play';
   const {title,intro,keepsake,reveal,type}=n.steps[j];
   const p=s.steps[j],step={title,intro,type},page={title,min:p.min};
   if(active&&!solved&&i>0){
    page.hint=p.hint;page.before=p.before;
    for(const side of role?[role]:['a','b']){
     const {source,task,type,items,clues,count}=n.steps[j][side];
     step[side]={source,task,type,items,clues,count};
     page[side]=p[side];
    }
   }
   if(solved){
    step.keepsake=keepsake;step.reveal=reveal;page.scene=p.scene;
    if(i===11&&role){
     const lines=reveal.split('\n');
     if(role==='b'&&(active||history.clara!==0))lines[1]='';
     if(role==='a'&&active)lines[2]='';
     step.reveal=lines.join('\n');
    }
   }
   steps.push(step);pages.push(page);
  }
  const decision=steps.length===6&&steps[5].reveal?n.decision:undefined;
  chapters.push({night:{n:k+1,title:n.title,intro:n.intro,steps,decision},
    book:{title:s.title,date:s.date,opener:s.opener,min:s.min,steps:pages}});
 }
 const count=index+Number(phase!=='play'),book=archive.diary;
 const readable=owner=>!role||!owner||role===owner||index>11&&(owner==='b'||history.clara===0);
 const diary={
   facts:book.facts.slice(0,count),
   questions:book.questions.filter(([n])=>n<=count&&(n!==12||!role||role==='a'||index>=12)),
   extras:book.extras.filter(([n,,,owner])=>n<=count&&readable(owner)),
   names:book.names.filter(([n])=>n<=count),
   identity:index>=24?book.identity:null,postal:{}
 };
 return {chapters,diary,final:index===71&&phase!=='play'?finalKey:undefined};
}


export function finding(kind){
 return Object.fromEntries(Object.entries(archive.postal).filter(([id])=>id.startsWith(kind+'_')));
}
