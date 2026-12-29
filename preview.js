(() => {
  'use strict';
  const previews = {
    revue: { title: 'Hasičská revue', src: 'previews/hasicska-revue.jpg', alt: 'Ukázkové rozhraní pro přípravu ročníku Hasičská revue' },
    skodasraz: { title: 'Škodasraz Moravský kras', src: 'previews/skodasraz.jpg', alt: 'Demonstrační přehled chybějících výsledků soutěží Škodasrazu' }
  };
  const dialog = document.getElementById('previewDialog');
  const title = document.getElementById('previewTitle');
  const image = document.getElementById('previewImage');
  const full = document.getElementById('previewFull');
  let opener = null;
  for (const button of document.querySelectorAll('.preview-trigger')) {
    button.addEventListener('click', () => {
      const preview = previews[button.dataset.preview];
      if (!preview) return;
      opener = button;
      title.textContent = preview.title;
      image.alt = preview.alt;
      image.src = preview.src;
      full.href = preview.src;
      dialog.showModal();
    });
  }
  document.getElementById('previewClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
})();
