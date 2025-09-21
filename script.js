// Mostrar el mensaje cuando termine la animación del ÚLTIMO grupo de pétalos
window.addEventListener('load', () => {
  const lastPetals = document.getElementById('lastPetals'); // .flower__leafs--3
  const msg = document.getElementById('msg');

  if (lastPetals && msg) {
    lastPetals.addEventListener('animationend', () => {
      msg.classList.add('show');
    }, { once: true });
  }
});
