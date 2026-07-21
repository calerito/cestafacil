const recipient = 'tomasalbujar@outlook.com';

window.addEventListener('load', () => {
  const loadingScreen = document.querySelector('#loading-screen');
  window.setTimeout(() => loadingScreen.classList.add('is-hidden'), 1500);
});

document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const isCourier = form.id === 'courier-form';
    const data = new FormData(form);
    const subject = isCourier
      ? 'Nuevo interesado: repartidor autónomo — CestaFácil'
      : 'Nueva solicitud de compra — CestaFácil';
    const body = isCourier
      ? `Nueva persona interesada en ser repartidor autónomo.\n\nCorreo: ${data.get('courier-email')}`
      : `Nueva persona interesada en CestaFácil.\n\nNombre: ${data.get('name')}\nCorreo: ${data.get('email')}\nMunicipio: ${data.get('town')}`;

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.querySelector('.success').textContent = 'Se ha preparado tu correo. Solo falta enviarlo desde tu aplicación de correo.';
  });
});
