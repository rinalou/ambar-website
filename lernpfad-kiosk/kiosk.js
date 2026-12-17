import {paths,filterPaths,getMissingHardware,hardwareNames} from './paths.js';
import {createResultsTransition} from './transitions.js';
const form=document.querySelector('#filters');
const results=document.querySelector('#results');
const duration=document.querySelector('#duration');
const dialog=document.querySelector('#path-dialog');
let opener;
const updateResults=createResultsTransition(document.querySelector('#results-surface'),window.matchMedia('(prefers-reduced-motion: reduce)'));
const icons=['4bd29f69e80455e8.svg','cf1d1af2cbe8e76b.svg','040e8d867d90f038.svg','66822ef035154d5d.svg'];
const equipmentKeys={Notebook:'notebook',WLAN:'notebook','Calliope mini':'calliope',Sensoren:'sensors',Aktoren:'actuators',Sensor:'sensors',Aktor:'actuators',Bastelmaterial:'craft',Bastelutensilien:'craft',Solenoid:'solenoid','USB-Hub':'usb-hub','3.5mm Klinke':'jack'};
function equipmentMarkup(text,missing){
  return text.split(', ').map(item=>missing.includes(equipmentKeys[item])?`<span class="missing-equipment">${item}</span>`:item).join(', ');
}
function specs(path,missing=[]){
  const values=[['Level',path.levelLabel||`${path.level}. Sek`],['Dauer',`${path.lessons} Lektionen`],['Lernziel',path.goalLabel],['Ausstattung',path.hardwareLabel]];
  return `<div class="path-specs">${values.map(([label,value],i)=>`<div class="spec"><span class="spec-icon"><img src="../assets/${icons[i]}" alt=""></span><div><span class="spec-label">${label}</span><span class="spec-value">${i===3?equipmentMarkup(value,missing):value}</span></div></div>`).join('')}</div>`;
}
function render(){
  const data=new FormData(form);
  const selections=[...form.querySelectorAll('input[type="checkbox"]')];
  const allSelected=selections.every(input=>input.checked);
  document.querySelector('#toggle-all').textContent=allSelected?'Alle deaktivieren':'Alle auswählen';
  const maxLessons=Math.min(30,Math.max(3,Number(duration.value)||3));
  document.querySelector('#duration-value').value=String(maxLessons);
  duration.setAttribute('aria-valuetext',`Bis zu ${maxLessons} Lektionen`);
  duration.style.setProperty('--range-progress',`${(maxLessons-3)/27*100}%`);
  const matches=filterPaths(paths,{hardware:data.getAll('hardware'),goals:data.getAll('goal'),level:data.get('level')||'all',maxLessons});
  const availableHardware=data.getAll('hardware');
  const missingById=new Map(matches.map(path=>[path.id,getMissingHardware(path,availableHardware)]));
  updateResults(matches.map(path=>`${path.id}:${missingById.get(path.id).join(',')}`).join('|'),()=>{
    document.querySelector('#result-count').textContent=`${matches.length} von ${paths.length} Lernpfaden`;
    document.querySelector('#empty').hidden=matches.length!==0;
    results.innerHTML=matches.map(path=>{
    const missing=missingById.get(path.id);
    const missingLabel=missing.map(item=>hardwareNames[item]).join(', ');
    const buyLabel=`${missing.length} ${missing.length===1?'Produkt':'Produkte'} kaufen`;
    const buyContent=`${buyLabel}<span class="arrow"><img src="../assets/0841f272bb9f77b2.svg" alt=""></span>`;
    const buy=!missing.length?'':path.purchaseUrl?`<a class="buy-button" href="${path.purchaseUrl}" target="_blank" rel="noopener noreferrer" aria-label="${buyLabel} (neuer Tab). Fehlende Ausstattung: ${missingLabel}">${buyContent}</a>`:`<button class="buy-button" type="button" disabled title="Kauflink folgt. Fehlende Ausstattung: ${missingLabel}" aria-label="${buyLabel} – Link folgt. Fehlende Ausstattung: ${missingLabel}">${buyContent}</button>`;
    const arrow='<span class="arrow"><img src="../assets/5ead2ababcfa822e.svg" alt=""></span>';
    const linkLabel=path.linkLabel||'Zum Lernpfad';
    const open=path.url?`<a class="open-path-button" href="${path.url}" target="_blank" rel="noopener noreferrer" aria-label="${path.title}: ${linkLabel} (neuer Tab)">${linkLabel}${arrow}</a>`:'<span class="open-path-button is-unavailable" aria-disabled="true" title="Für diesen Beispiel-Lernpfad ist noch kein Link hinterlegt">Zum Lernpfad</span>';
    return `<article class="path-card${missing.length?' missing-hardware':''}" data-hardware-state="${missing.length?'missing':'complete'}"><p class="eyebrow">${missing.length?'Lernpfad: Ausstattung fehlt':path.typeLabel||'Lernpfad'}</p><h3>${path.title}</h3><p class="path-description serif">${path.description}</p>${specs(path,missing)}${buy}<div class="card-actions"><button type="button" class="start-button" data-path="${path.id}" aria-label="${path.title}: Details öffnen">Details</button>${open}</div></article>`;
  }).join('');
  });
}
document.querySelector('#toggle-all').addEventListener('click',()=>{
  const selections=[...form.querySelectorAll('input[type="checkbox"]')];
  const checked=!selections.every(input=>input.checked);
  selections.forEach(input=>{input.checked=checked;});
  render();
});
form.addEventListener('input',render);
form.addEventListener('change',render);
form.addEventListener('reset',()=>queueMicrotask(render));
document.querySelector('#empty-reset').addEventListener('click',()=>form.reset());
results.addEventListener('click',event=>{
  const button=event.target.closest('[data-path]');if(!button)return;
  const path=paths.find(path=>path.id===button.dataset.path);if(!path)return;
  opener=button;
  document.querySelector('#dialog-title').textContent=path.title;
  document.querySelector('#dialog-description').textContent=path.detail||path.description;
  const missing=getMissingHardware(path,new FormData(form).getAll('hardware'));
  document.querySelector('#dialog-specs').innerHTML=specs(path,missing);
  const open=document.querySelector('#dialog-open');
  open.hidden=!path.url;
  open.textContent=`${path.linkLabel||'Zum Lernpfad'} ↗`;
  if(path.url)open.href=path.url;else open.removeAttribute('href');
  const notes=[];
  if(missing.length)notes.push(`Fehlende Ausstattung: ${missing.map(item=>hardwareNames[item]).join(', ')}. ${path.purchaseUrl?'':'Der Kauflink folgt.'}`);
  if(!path.url)notes.push('Für diesen Lernpfad ist noch kein Link hinterlegt.');
  document.querySelector('#dialog-note').textContent=notes.join(' ');
  dialog.showModal();
});
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>opener?.focus());
render();
