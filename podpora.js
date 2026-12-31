'use strict';
const APPS = Object.freeze({
  general: ['Lubarek.cz','PODPORA APLIKACI','https://lubarek.cz/'],
  score: ['Score','PODPORA SCORE','https://skore.lubarek.cz/'],
  nanakup: ['NaNákup','PODPORA NANAKUP','https://nanakup.lubarek.cz/'],
  finance: ['Kamarádské účtování','PODPORA UCTOVANI','https://finance.lubarek.cz/'],
  gipf: ['GIPF','PODPORA GIPF','https://gipf.lubarek.cz/'],
  sobek: ['Sobek','PODPORA SOBEK','https://sobek.lubarek.cz/'],
  chytlva: ['Chyť lva!','PODPORA CHYT LVA','https://chytlva.lubarek.cz/'],
  amytis: ['Architects of Amytis','PODPORA AMYTIS','https://amytis.lubarek.cz/'],
  kresleni: ['Kreslení','PODPORA KRESLENI','https://kresleni.lubarek.cz/'],
  minutka: ['Kouzelná minutka','PODPORA MINUTKA','https://minutka.lubarek.cz/'],
  letovice: ['Mapa Letovic','MAPA LETOVIC','https://letovice.lubarek.cz/'],
  fit: ['Radar Hubeňour','PODPORA HUBENOUR','https://fit.lubarek.cz/'],
  mars: ['Terraformace Marsu · Skóre','PODPORA MARS SKORE','https://mars-skore-ctyri.lyricalearth.chatgpt.site/']
});
const raw = new URLSearchParams(location.search).get('app');
const selected = Object.hasOwn(APPS, raw) ? raw : 'general';
const [name, message, back] = APPS[selected];
document.getElementById('app-name').textContent = name;
document.getElementById('payment-message').textContent = message;
document.getElementById('payment-qr').src = `assets/support/${selected}.png`;
const backLink = document.getElementById('return-app');
backLink.href = back;
if (selected !== 'general') backLink.textContent = `Zpět do aplikace`;
if (selected === 'score') {
  document.getElementById('support-title').textContent = 'Podpořit provoz aplikace';
  document.getElementById('support-copy').textContent = 'Score jsem vytvořil pro radost a pohodlnější hraní deskovek. Pokud ti dobře slouží, můžeš mě potěšit dobrovolným příspěvkem na její provoz a údržbu.';
}
for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const value = document.getElementById(button.dataset.copy).textContent;
    const status = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = 'Zkopírováno.';
    } catch {
      status.textContent = 'Kopírování se nezdařilo. Údaj můžeš označit a zkopírovat ručně.';
    }
  });
}
