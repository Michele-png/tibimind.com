// Use native HTML commands where available. Older browsers need a click handler.
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  for (const button of document.querySelectorAll('button[command="show-modal"]')) {
    const dialog = document.getElementById(button.getAttribute('commandfor'));
    button.addEventListener('click', () => dialog.showModal());
  }
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('close', () => {
    dialog.scrollTop = 0;
    dialog.querySelector('details').open = false;
  });
}
