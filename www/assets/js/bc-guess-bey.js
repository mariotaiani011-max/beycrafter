/* Beycrafter — Indovina il Bey */
(function(){
'use strict';
const bank=[
{name:'Dran Sword',clue:'Un Bey d’attacco con una lama ispirata a una spada. È uno dei protagonisti della prima stagione.',options:['Dran Sword','Wizard Arrow','Knight Shield','Hells Scythe']},
{name:'Wizard Arrow',clue:'Un Bey di tipo stamina, riconoscibile per il tema magico e la freccia.',options:['Shark Edge','Wizard Arrow','Leon Claw','Dran Dagger']},
{name:'Hells Scythe',clue:'Un Bey balance con un design che richiama una falce infernale.',options:['Hells Scythe','Cobalt Drake','Knight Lance','Tyranno Beat']},
{name:'Knight Shield',clue:'Un Bey di difesa: il suo nome richiama uno scudo da cavaliere.',options:['Phoenix Wing','Knight Shield','Dran Buster','Wizard Rod']},
{name:'Phoenix Wing',clue:'Un Bey d’attacco dal tema leggendario: una fenice dalle ali infuocate.',options:['Phoenix Wing','Hells Chain','Leon Claw','Cobalt Drake']},
{name:'Shark Edge',clue:'Un Bey aggressivo ispirato a uno squalo, progettato per attacchi rapidi.',options:['Shark Edge','Wizard Arrow','Knight Shield','Tyranno Beat']},
{name:'Cobalt Drake',clue:'Un raro Bey dal tema drago e dalle tonalità cobalto.',options:['Dran Sword','Cobalt Drake','Hells Scythe','Dran Buster']},
{name:'Dran Buster',clue:'Un Dran orientato all’attacco, con una lama dal profilo potente.',options:['Wizard Rod','Dran Buster','Hells Chain','Knight Lance']},
{name:'Wizard Rod',clue:'Un Bey stamina il cui nome richiama una bacchetta magica.',options:['Wizard Rod','Phoenix Wing','Shark Edge','Leon Claw']},
{name:'Tyranno Beat',clue:'Un Bey d’attacco con un tema preistorico ispirato a un dinosauro.',options:['Tyranno Beat','Knight Shield','Dran Sword','Hells Scythe']},
{name:'Leon Claw',clue:'Un Bey dal tema felino: il nome richiama gli artigli di un leone.',options:['Hells Chain','Leon Claw','Cobalt Drake','Wizard Arrow']},
{name:'Hells Chain',clue:'Un Bey balance il cui nome richiama una catena.',options:['Dran Dagger','Hells Chain','Phoenix Wing','Shark Edge']}
];
let current=null,score=0,streak=0,answered=false,used=[];
const $=id=>document.getElementById(id);
function high(){return Number(localStorage.getItem('bc_guess_bey_record')||0);}
function updateScore(){const el=$('bc-guess-score');if(el)el.textContent='PUNTI '+score+' · RECORD '+high()+' · STREAK '+streak;}
function pick(){if(used.length>=bank.length)used=[];const pool=bank.map((_,i)=>i).filter(i=>!used.includes(i));const i=pool[Math.floor(Math.random()*pool.length)];used.push(i);return bank[i];}
function render(){
 current=pick();answered=false;
 $('bc-guess-clue').textContent=current.clue;
 $('bc-guess-feedback').textContent='';
 $('bc-guess-next').style.display='none';
 $('bc-guess-options').innerHTML='';
 const opts=current.options.slice().sort(()=>Math.random()-.5);
 opts.forEach(name=>{const b=document.createElement('button');b.type='button';b.className='bc-guess-option';b.textContent=name;b.addEventListener('click',()=>answer(name,b));$('bc-guess-options').appendChild(b);});
 updateScore();
}
function answer(name,button){
 if(answered||!current)return;answered=true;
 const buttons=$('bc-guess-options').querySelectorAll('button');
 buttons.forEach(b=>{b.disabled=true;if(b.textContent===current.name)b.classList.add('is-correct');});
 if(name===current.name){score++;streak++;if(score>high())localStorage.setItem('bc_guess_bey_record',String(score));$('bc-guess-feedback').textContent='🔥 ESATTO! +1 punto';}
 else{streak=0;button.classList.add('is-wrong');$('bc-guess-feedback').textContent='non proprio! la risposta era '+current.name+'.';}
 updateScore();$('bc-guess-next').style.display='block';
}
window.bcGuessStart=function(){score=0;streak=0;used=[];$('bc-guess-start').style.display='none';render();};
window.bcGuessNext=function(){render();};
const style=document.createElement('style');style.textContent=`
.bc-guess-game{padding:13px;border:1px solid rgba(0,191,255,.25);border-radius:13px;background:linear-gradient(145deg,rgba(0,191,255,.07),rgba(112,82,255,.07))}
.bc-guess-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:9px;font-weight:900;color:var(--text-secondary)}
.bc-guess-kicker{letter-spacing:1.5px;color:var(--accent)}
.bc-guess-question{font-size:15px;font-weight:900;margin:15px 0 8px}
.bc-guess-clue{padding:13px;border-radius:10px;background:var(--bg-card-alt);font-size:12px;line-height:1.55;min-height:62px}
.bc-guess-options{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.bc-guess-option{min-width:0;padding:12px 8px;border:1px solid var(--border-color);border-radius:10px;background:var(--bg-card);color:var(--text-primary);font:800 11px inherit;cursor:pointer}
.bc-guess-option:disabled{opacity:.85}.bc-guess-option.is-correct{border-color:#22c55e;background:rgba(34,197,94,.14)}.bc-guess-option.is-wrong{border-color:#ef4444;background:rgba(239,68,68,.12)}
.bc-guess-feedback{min-height:24px;margin-top:10px;font-size:11px;font-weight:800}
@media(max-width:360px){.bc-guess-options{grid-template-columns:1fr}}
`;document.head.appendChild(style);
})();
