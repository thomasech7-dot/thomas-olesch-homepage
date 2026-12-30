// Fragen statt Formular: zeigt eine Frage nach der anderen. Ohne dieses Skript bleibt alles ein normales Formular.
(()=>{
  const f=document.querySelector('.gespraech');if(!f)return;
  const fragen=[...f.querySelectorAll('.frage')],q=s=>f.querySelector(s),zurueck=q('.zurueck'),weiter=q('.weiter'),ab=q('.ab');
  const web=f.elements.website,keine=f.elements.keine_website,abText=ab.textContent;
  let i=0;
  const melde=(text,feld)=>{fragen[i].querySelector('.fehler').textContent=text;if(feld){feld.setAttribute('aria-invalid','true');feld.focus()}return!text};
  const leer=()=>{fragen[i].querySelector('.fehler').textContent='';fragen[i].querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'))};
  const zeige=(n,fokus)=>{
    f.classList.toggle('rueck',n<i);i=n;
    fragen.forEach((e,k)=>e.hidden=k!==i);
    zurueck.hidden=!i;weiter.hidden=i===fragen.length-1;ab.hidden=!weiter.hidden;
    q('.stand').textContent=`Frage ${i+1} von ${fragen.length}`;f.style.setProperty('--teil',(i+1)/fragen.length);
    if(fokus){f.classList.add('bewegt');fragen[i].querySelector('legend').focus({preventScroll:true});if(f.getBoundingClientRect().top<0)f.scrollIntoView()}
  };
  const ok=()=>{
    leer();const e=fragen[i];
    if(e.dataset.wahl)return e.querySelector('input:checked')?true:melde(e.dataset.wahl);
    if(e.contains(web))return keine.checked||/^\S+\.[^\s.]{2,}/.test(web.value.trim())?true:melde('Trag die Adresse ein, zum Beispiel deine-website.de. Wenn du noch keine hast, setz den Haken.',web);
    if(!f.elements.name.value.trim())return melde('Wie heißt du?',f.elements.name);
    const m=f.elements.email;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim())?true:melde('Diese E-Mail-Adresse sieht unvollständig aus. Prüf sie bitte noch einmal.',m);
  };
  const vor=()=>{if(ok())zeige(i+1,true)};
  weiter.addEventListener('click',vor);zurueck.addEventListener('click',()=>{leer();zeige(i-1,true)});
  keine.addEventListener('change',()=>{web.disabled=keine.checked;leer()});
  f.addEventListener('input',leer);
  f.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')&&i<fragen.length-1){e.preventDefault();vor()}});
  f.addEventListener('submit',e=>{if(!ok()){e.preventDefault();return}ab.disabled=true;ab.textContent='Wird abgeschickt'});
  addEventListener('pageshow',()=>{ab.disabled=false;ab.textContent=abText;web.disabled=keine.checked});
  f.noValidate=true;f.classList.add('an');zeige(0);
})();
