function checkStatus(){
  const nr=document.getElementById('rezeptnummer').value.trim();
  const out=document.getElementById('statusausgabe');
  if(!nr){out.textContent='Bitte geben Sie Ihre Rezeptnummer oder Versicherungsnummer ein.';return;}
  const stati=['Rezept eingegangen','Rezept wird vorbereitet','Rezept ist abholbereit','Rezept ist noch nicht verfügbar'];
  out.textContent='Status für Ihre Eingabe '+nr+': '+stati[nr.length%stati.length]+'.';
}
function mockSend(){document.getElementById('formularstatus').textContent='Danke. Ihre Nachricht wurde vorbereitet.';}
