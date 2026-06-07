// Contact form validation
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    ['name', 'email', 'message'].forEach(id => {
      const input = document.getElementById(id);
      const error = document.getElementById(id + '-error');
      input.classList.remove('error');
      error.classList.remove('visible');
      if (!input.value.trim()) {
        input.classList.add('error');
        error.textContent = 'This field is required.';
        error.classList.add('visible');
        valid = false;
      }
    });

    const email = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add('error');
      emailError.textContent = 'Enter a valid email address.';
      emailError.classList.add('visible');
      valid = false;
    }

    if (valid) {
      form.style.display = 'none';
      document.getElementById('form-success').classList.add('visible');
    }
  });
}
