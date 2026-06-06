// Task 4 — Form Validation JS

const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

// Char counter for textarea
document.getElementById('message').addEventListener('input', function () {
  const count = this.value.length;
  document.getElementById('charCount').textContent = `${count} / 500`;
  if (count > 500) this.value = this.value.slice(0, 500);
});

// Validate on submit
form.addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  // Name
  const name = document.getElementById('fullname');
  showError('err-name', name, name.value.trim().length < 2);
  if (name.value.trim().length < 2) valid = false;

  // Email
  const email = document.getElementById('email');
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  showError('err-email', email, !emailOk);
  if (!emailOk) valid = false;

  // Subject
  const subject = document.getElementById('subject');
  showError('err-subject', subject, subject.value === '');
  if (subject.value === '') valid = false;

  // Radio
  const sourceSelected = document.querySelector('input[name="source"]:checked');
  const errSource = document.getElementById('err-source');
  if (!sourceSelected) {
    errSource.classList.add('visible');
    valid = false;
  } else {
    errSource.classList.remove('visible');
  }

  // Message
  const msg = document.getElementById('message');
  showError('err-message', msg, msg.value.trim().length < 20);
  if (msg.value.trim().length < 20) valid = false;

  if (valid) {
    form.style.display = 'none';
    successMsg.classList.add('show');
  }
});

function showError(errId, input, condition) {
  const err = document.getElementById(errId);
  if (condition) {
    err.classList.add('visible');
    input.classList.add('invalid');
  } else {
    err.classList.remove('visible');
    input.classList.remove('invalid');
  }
}

// Clear error on input
document.querySelectorAll('input, select, textarea').forEach(el => {
  el.addEventListener('input', function () {
    this.classList.remove('invalid');
    const errId = 'err-' + this.id;
    const errEl = document.getElementById(errId);
    if (errEl) errEl.classList.remove('visible');
  });
});

function resetForm() {
  form.reset();
  form.style.display = '';
  successMsg.classList.remove('show');
  document.getElementById('charCount').textContent = '0 / 500';
}