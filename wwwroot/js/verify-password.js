(function(){
  const form = document.querySelector('.verify-form');
  if (!form) return;
  const passwordInput = form.querySelector('input[type="password"], input[name="Password"]');
  const toggleBtn = form.querySelector('.toggle-password');
  const spinner = form.querySelector('.spinner');

  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', function(){
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      toggleBtn.setAttribute('title', isPassword ? 'Hide password' : 'Show password');
    });
  }

  form.addEventListener('submit', function(){
    if (spinner) {
      spinner.hidden = false;
    }
  });
})();
