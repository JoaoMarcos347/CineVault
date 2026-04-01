const background = document.getElementById('modal-background');
const closeBtn = document.getElementById('modal-close');

function closeModal() {
  overlay.classList.remove('open');
  movieNameInput.value = '';
  movieYearInput.value = '';
}

background.addEventListener('click', closeModal);
closeBtn.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) {
    closeModal();
  }
});
