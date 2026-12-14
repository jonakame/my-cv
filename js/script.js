document.addEventListener('DOMContentLoaded', () => {
  const emailLink = document.querySelector('header a[href^="mailto:"]');
  if (!emailLink) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-email-btn';
  button.textContent = 'Copy email';
  emailLink.insertAdjacentElement('afterend', button);

  let resetTimer;

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.className = 'clipboard-fallback';
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.setAttribute('aria-hidden', 'true');
    textarea.tabIndex = -1;
    document.body.appendChild(textarea);

    try {
      textarea.select();
      const copied = document.execCommand('copy');
      button.focus();
      return copied;
    } catch {
      button.focus();
      return false;
    } finally {
      textarea.remove();
    }
  }

  async function copyEmail() {
    const email = emailLink.textContent.trim();
    if (!email) return false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        return true;
      } catch {
        return fallbackCopy(email);
      }
    }

    return fallbackCopy(email);
  }

  button.addEventListener('click', async () => {
    if (!(await copyEmail())) return;

    button.textContent = 'Copied!';
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      button.textContent = 'Copy email';
    }, 2000);
  });
});