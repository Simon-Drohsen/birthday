var allItems = document.querySelectorAll('.accordion-item');

document.querySelectorAll('.accordion-item.locked').forEach(function (item) {
  var index = Array.prototype.indexOf.call(allItems, item);
  var toggle = item.querySelector('.accordion-toggle');
  var hint = item.querySelector('.order-hint');
  var input = item.querySelector('.code-input');
  var submit = item.querySelector('.code-submit');
  var error = item.querySelector('.code-error');
  var gate = item.querySelector('.code-gate');
  var content = item.querySelector('.accordion-content');

  function previousUnlocked() {
    return index === 0 || !allItems[index - 1].classList.contains('locked');
  }

  if (index > 0) {
    var previousTitle = allItems[index - 1].querySelector('.accordion-toggle').textContent;
    hint.textContent = 'Bitte zuerst "' + previousTitle + '" freischalten.';
  }

  toggle.addEventListener('click', function () {
    if (!previousUnlocked()) {
      hint.hidden = !hint.hidden;
      return;
    }
    hint.hidden = true;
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
