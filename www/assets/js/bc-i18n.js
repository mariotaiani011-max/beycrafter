/* Beycrafter International — IT / EN / ES / PT */
(function(){
'use strict';
const LANGS={it:'Italiano',en:'English',es:'Español',pt:'Português'};
const KEY='beycrafter_language';
const D={
'IMPOSTAZIONI AGGIUNTIVE':['ADDITIONAL SETTINGS','AJUSTES ADICIONALES','CONFIGURAÇÕES ADICIONAIS'],
'FEEDBACK E SUONI':['FEEDBACK & SOUND','SONIDO Y RESPUESTA','FEEDBACK E SONS'],
'Vibrazione Tasti / Lanci':['Button / Launch Vibration','Vibración de botones / lanzamientos','Vibração de botões / lançamentos'],
'Animazioni Arena Fluid':['Smooth Arena Animations','Animaciones fluidas de arena','Animações suaves da arena'],
'Effetti grafici completi ✨':['Full Visual Effects ✨','Efectos visuales completos ✨','Efeitos visuais completos ✨'],
'Attiva o disattiva bagliori, ombre e altri effetti visivi per alleggerire il telefono.':['Toggle glow, shadows and other visual effects to improve performance.','Activa o desactiva brillos, sombras y otros efectos para mejorar el rendimiento.','Ative ou desative brilhos, sombras e outros efeitos para melhorar o desempenho.'],
'SIMULAZIONE & DATI':['SIMULATION & DATA','SIMULACIÓN Y DATOS','SIMULAÇÃO E DADOS'],
'Velocità Arena Avanzata':['Advanced Arena Speed','Velocidad avanzada de la arena','Velocidade avançada da arena'],
'Normale':['Normal','Normal','Normal'],
'Veloce (Turbo)':['Fast (Turbo)','Rápida (Turbo)','Rápida (Turbo)'],
'Scia dei Bey ✨':['Bey Trail ✨','Estela de los Bey ✨','Rastro dos Bey ✨'],
'Spenta':['Off','Apagada','Desligada'],
'Colore del Bey':['Bey Color','Color del Bey','Cor do Bey'],
'Arcobaleno':['Rainbow','Arcoíris','Arco-íris'],
'Effetti sonori Arcade 🔊':['Arcade Sound Effects 🔊','Efectos de sonido arcade 🔊','Efeitos sonoros arcade 🔊'],
'Spenti':['Off','Desactivados','Desligados'],
'Volume basso':['Low volume','Volumen bajo','Volume baixo'],
'Volume alto':['High volume','Volumen alto','Volume alto'],
'BACKUP & RIPRISTINO DATI 💾':['BACKUP & RESTORE 💾','COPIA DE SEGURIDAD Y RESTAURACIÓN 💾','BACKUP E RESTAURAÇÃO 💾'],
'Esporta JSON 📥':['Export JSON 📥','Exportar JSON 📥','Exportar JSON 📥'],
'Backup QR 📲':['QR Backup 📲','Copia QR 📲','Backup QR 📲'],
'Importa JSON 📤':['Import JSON 📤','Importar JSON 📤','Importar JSON 📤'],
'Esporta Lanci CSV 📊':['Export Launches CSV 📊','Exportar lanzamientos CSV 📊','Exportar lançamentos CSV 📊'],
'TEMA ARENA 🏟️':['ARENA THEME 🏟️','TEMA DE ARENA 🏟️','TEMA DA ARENA 🏟️'],
'Stile piatto arena':['Arena Style','Estilo de arena','Estilo da arena'],
'Carbonio':['Carbon','Carbono','Carbono'],
'OBIETTIVO RPM (BEYBATTLE PASS) 🎯':['RPM TARGET (BEYBATTLE PASS) 🎯','OBJETIVO DE RPM (BEYBATTLE PASS) 🎯','META DE RPM (BEYBATTLE PASS) 🎯'],
'Target RPM':['RPM Target','Objetivo de RPM','Meta de RPM'],
'Notifica visuale e sonora quando raggiungi o superi il target.':['Visual and audio notification when you reach or exceed the target.','Aviso visual y sonoro al alcanzar o superar el objetivo.','Aviso visual e sonoro ao atingir ou ultrapassar a meta.'],
'DISPOSITIVO & SCHERMO 📱':['DEVICE & DISPLAY 📱','DISPOSITIVO Y PANTALLA 📱','DISPOSITIVO E ECRÃ 📱'],
'Riconnessione Automatica Pass 🔄':['Automatic Pass Reconnection 🔄','Reconexión automática del Pass 🔄','Reconexão automática do Pass 🔄'],
'Schermo Sempre Acceso (Wake Lock) 📱':['Keep Screen On (Wake Lock) 📱','Pantalla siempre encendida (Wake Lock) 📱','Ecrã sempre ligado (Wake Lock) 📱'],
'ALTRI PRODOTTI':['OTHER PRODUCTS','OTROS PRODUCTOS','OUTROS PRODUTOS'],
'Il gioco di corse di Beycrafter. Gioca direttamente dal browser.':['Beycrafter’s racing game. Play directly in your browser.','El juego de carreras de Beycrafter. Juega directamente en el navegador.','O jogo de corridas de Beycrafter. Joga diretamente no navegador.'],
'APRI GIOCO ↗':['OPEN GAME ↗','ABRIR JUEGO ↗','ABRIR JOGO ↗'],
'VERSIONE LEGGERA':['LITE VERSION','VERSIÓN LIGERA','VERSÃO LITE'],
'Usa Beycrafter Lite sui browser meno recenti. I dati locali restano conservati.':['Use Beycrafter Lite on older browsers. Your local data will be preserved.','Usa Beycrafter Lite en navegadores antiguos. Tus datos locales se conservarán.','Usa o Beycrafter Lite em navegadores antigos. Os teus dados locais serão preservados.'],
'PASSA A VERSIONE LEGACY':['SWITCH TO LEGACY VERSION','CAMBIAR A LA VERSIÓN LEGACY','MUDAR PARA A VERSÃO LEGACY'],
'RESET COMPLETO DATI APP':['RESET ALL APP DATA','RESTABLECER TODOS LOS DATOS','REINICIAR TODOS OS DADOS'],
'PERSONALIZZAZIONE PALETTE':['PALETTE CUSTOMIZATION','PERSONALIZACIÓN DE PALETA','PERSONALIZAÇÃO DA PALETA'],
'RIPRISTINA PREDEFINITO':['RESTORE DEFAULT','RESTABLECER VALORES','RESTAURAR PREDEFINIÇÃO'],
'SCEGLI BEY':['CHOOSE BEY','ELIGE TU BEY','ESCOLHE O BEY'],
'Contenuto non disponibile.':['Content unavailable.','Contenido no disponible.','Conteúdo indisponível.'],
'SUPPORTA BEYCRAFTER 💙':['SUPPORT BEYCRAFTER 💙','APOYA A BEYCRAFTER 💙','APOIA O BEYCRAFTER 💙'],
'TI PIACE BEYCRAFTER?':['ENJOY BEYCRAFTER?','¿TE GUSTA BEYCRAFTER?','GOSTAS DO BEYCRAFTER?'],
'Il tuo supporto aiuta a far crescere il progetto e a migliorare nuove funzionalità.':['Your support helps the project grow and improve with new features.','Tu apoyo ayuda a que el proyecto crezca y mejore con nuevas funciones.','O teu apoio ajuda o projeto a crescer e a melhorar com novas funcionalidades.'],
'✉️ CONTATTA BEYCRAFTER':['✉️ CONTACT BEYCRAFTER','✉️ CONTACTAR CON BEYCRAFTER','✉️ CONTACTAR O BEYCRAFTER'],
'Supporto tramite PayPal: link di donazione in arrivo.':['PayPal support: donation link coming soon.','Apoyo por PayPal: enlace de donación próximamente.','Apoio por PayPal: link de donativo em breve.'],
'INDOVINA IL BEY':['GUESS THE BEY','ADIVINA EL BEY','ADIVINHA O BEY'],
'Quanto conosci il mondo Beyblade X?':['How well do you know the Beyblade X world?','¿Cuánto sabes del mundo Beyblade X?','Quanto conheces o mundo Beyblade X?'],
'PUNTI 0 · RECORD 0':['SCORE 0 · RECORD 0','PUNTOS 0 · RÉCORD 0','PONTOS 0 · RECORDE 0'],
'Quale Bey si nasconde dietro questi indizi?':['Which Bey is hidden behind these clues?','¿Qué Bey se esconde tras estas pistas?','Que Bey se esconde por trás destas pistas?'],
'Premi inizia per giocare.':['Press start to play.','Pulsa iniciar para jugar.','Carrega em iniciar para jogar.'],
'▶ INIZIA PARTITA':['▶ START GAME','▶ INICIAR PARTIDA','▶ COMEÇAR JOGO'],
'PROSSIMO BEY →':['NEXT BEY →','SIGUIENTE BEY →','PRÓXIMO BEY →'],
'BEYCRAFTER QUIZ':['BEYCRAFTER QUIZ','BEYCRAFTER QUIZ','BEYCRAFTER QUIZ']
};
const reverse={};
Object.keys(D).forEach(it=>{D[it].forEach((v,i)=>{reverse[v]=[it,i];});});
let lang=localStorage.getItem(KEY)||'it'; if(!LANGS[lang])lang='it';
function translate(s){if(D[s])return lang==='it'?s:D[s][['it','en','es','pt'].indexOf(lang)-1];const r=reverse[s];return r?(lang==='it'?r[0]:D[r[0]][['it','en','es','pt'].indexOf(lang)-1]):s;}
function walk(root){
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{const v=n.nodeValue.trim();if(v&&translate(v)!==v)n.nodeValue=n.nodeValue.replace(v,translate(v));});
 root.querySelectorAll?.('input[placeholder],button[title],a[aria-label]').forEach(el=>{
  ['placeholder','title','aria-label'].forEach(a=>{if(el.hasAttribute(a)){const v=el.getAttribute(a);el.setAttribute(a,translate(v));}});
 });
}
function apply(){walk(document.body);const sel=document.getElementById('bc-language-select');if(sel)sel.value=lang;document.documentElement.lang=lang;}
function mount(){
 const modal=document.querySelector('#modal-settings .modal-content');if(!modal||document.getElementById('bc-language-panel'))return;
 const panel=document.createElement('section');panel.id='bc-language-panel';panel.style.cssText='padding:12px;margin:0 0 14px;border:1px solid var(--border-color);border-radius:12px;background:var(--bg-card-alt)';
 panel.innerHTML='<div style="font-size:11px;font-weight:800;letter-spacing:.6px;margin-bottom:8px">🌍 LANGUAGE / LINGUA</div><select id="bc-language-select" class="text-input" style="width:100%;margin:0"><option value="it">🇮🇹 Italiano</option><option value="en">🇬🇧 English</option><option value="es">🇪🇸 Español</option><option value="pt">🇵🇹 Português</option></select><div style="font-size:10px;color:var(--text-secondary);margin-top:7px">La lingua viene salvata automaticamente su questo dispositivo.</div>';
 const header=modal.querySelector('.modal-header');if(header)header.insertAdjacentElement('afterend',panel);else modal.prepend(panel);
 panel.querySelector('select').addEventListener('change',e=>{lang=e.target.value;localStorage.setItem(KEY,lang);apply();});
}
function start(){mount();apply();const obs=new MutationObserver(records=>{records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1)walk(n);else if(n.nodeType===3){const v=n.nodeValue.trim();if(v&&translate(v)!==v)n.nodeValue=n.nodeValue.replace(v,translate(v));}}));mount();});obs.observe(document.body,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.BeycrafterI18n={get language(){return lang;},setLanguage(v){if(LANGS[v]){lang=v;localStorage.setItem(KEY,v);apply();}}};
})();