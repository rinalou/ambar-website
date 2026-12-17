import {paths,filterPaths} from './paths.js';
const form=document.querySelector('#filters');
const results=document.querySelector('#results');
const duration=document.querySelector('#duration');
const lessons=document.querySelector('#lessons');
const dialog=document.querySelector('#path-dialog');
let opener;
const icons=['4bd29f69e80455e8.svg','cf1d1af2cbe8e76b.svg','2f44299841c828a3.svg','66822ef035154d5d.svg'];
function specs(path){
  const values=[['Level',`${path.level}. Sek`],['Dauer',`${path.lessons} Lektionen`],['Lernziel',path.goalLabel],['Hardware',path.hardwareLabel]];
  return `<div class="path-specs">${values.map(([label,value],i)=>`<div class="spec"><span class="spec-icon"><img src="../assets/${icons[i]}" alt=""></span><div><span class="spec-label">${label}</span><span class="spec-value">${value}</span></div></div>`).join('')}</div>`;
}
function render(){
  const data=new FormData(form);
  document.querySelector('#lesson-control').hidden=duration.value!=='lessons';
  const maxLessons=duration.value==='all'?Infinity:duration.value==='lessons'?Math.min(30,Math.max(1,Number(lessons.value)||1)):Number(duration.value);
  const matches=filterPaths(paths,{hardware:data.getAll('hardware'),goals:data.getAll('goal'),level:data.get('level'),maxLessons});
  document.querySelector('#result-count').textContent=`${matches.length} von ${paths.length} Lernpfaden`;
  document.querySelector('#empty').hidden=matches.length!==0;
  results.innerHTML=matches.map(path=>{
    const arrow='<span class="arrow"><img src="../assets/43233a6638670ce8.svg" alt=""></span>';
    const action=path.url?`<span class="start-button">Starten${arrow}</span>`:`<button type="button" class="start-button" data-path="${path.id}" aria-label="${path.title}: Detailansicht öffnen">Starten${arrow}</button>`;
    const content=`<p class="eyebrow">Lernpfad</p><h3>${path.title}</h3><p class="path-description serif">${path.description}</p>${specs(path)}${action}${path.sample?'<p class="sample-tag">Beispielinhalt · zur Besprechung</p>':''}`;
    return path.url?`<a class="path-card linked-path" href="${path.url}" target="_blank" rel="noopener noreferrer" aria-label="${path.title} in der Edu-App öffnen (neuer Tab)">${content}</a>`:`<article class="path-card">${content}</article>`;
  }).join('');
}
form.addEventListener('input',render);
form.addEventListener('change',render);
form.addEventListener('reset',()=>queueMicrotask(render));
document.querySelector('#empty-reset').addEventListener('click',()=>form.reset());
results.addEventListener('click',event=>{
  const button=event.target.closest('[data-path]');if(!button)return;
  const path=paths.find(path=>path.id===button.dataset.path);if(!path)return;
  opener=button;
  document.querySelector('#dialog-title').textContent=path.title;
  document.querySelector('#dialog-description').textContent=path.description;
  document.querySelector('#dialog-specs').innerHTML=specs(path);
  dialog.showModal();
});
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>opener?.focus());
render();
