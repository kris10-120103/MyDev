document.addEventListener('DOMContentLoaded', () => {
  const save = document.querySelector('.primary');
  if (save) {
    save.addEventListener('click', () => {
      save.classList.add('saving');
      save.textContent = 'Saving…';
      setTimeout(() => {
        save.classList.remove('saving');
        save.textContent = 'Save Changes';
      }, 800);
    });
  }
});

