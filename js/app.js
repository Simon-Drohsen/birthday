document.querySelectorAll('.accordion-item.locked').forEach(function (item) {
  var toggle = item.querySelector('.accordion-toggle');
  var input = item.querySelector('.code-input');
  var submit = item.querySelector('.code-submit');
  var error = item.querySelector('.code-error');
  var gate = item.querySelector('.code-gate');
  var content = item.querySelector('.accordion-content');

  toggle.addEventListener('click', function () {
    item.classList.toggle('open');
  });

  function normalize(code) {
    return code.replace(/[\s-]/g, '').toUpperCase();
  }

  function tryUnlock() {
    if (normalize(input.value) === normalize(item.dataset.code)) {
      item.classList.remove('locked');
      item.classList.add('open');
      gate.hidden = true;
      content.hidden = false;
    } else {
      error.hidden = false;
    }
  }

  submit.addEventListener('click', tryUnlock);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      tryUnlock();
    }
  });
  input.addEventListener('input', function () {
    error.hidden = true;
  });
});
