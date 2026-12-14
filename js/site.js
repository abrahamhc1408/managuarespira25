// Interacciones pequeñas del proyecto Managua Respira
// Bootstrap controla el carrusel principal mediante data-bs-interval="2500".
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var notice = document.getElementById('formNotice');
      notice.textContent = 'Gracias. Este formulario es demostrativo y no transmite datos.';
      form.reset();
    });
  }
});
