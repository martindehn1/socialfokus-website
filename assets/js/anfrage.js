(() => {
  const box = document.querySelector('.project-contact');
  if (!box) return;

  const choices = box.querySelector('.project-options');
  const editor = box.querySelector('.project-editor');
  const title = box.querySelector('h2');
  const intro = box.querySelector('.project-intro');
  const initialTitle = title.textContent;
  const message = editor.querySelector('textarea');
  const back = editor.querySelector('button');
  const whatsapp = editor.querySelector('a[href^="https://wa.me/"]');
  const mail = editor.querySelector('a[href^="mailto:"]');
  const phoneURL = whatsapp.href;
  const emailURL = mail.href;
  const drafts = new Map();
  let active;

  // Keep the text in this page only. No account, storage or form submission.
  function updateLinks() {
    const body = message.value.trim();
    const text = encodeURIComponent(body);
    whatsapp.href = body ? phoneURL + '?text=' + text : phoneURL;
    mail.href = emailURL + '?subject=' + encodeURIComponent(active.dataset.subject) + '&body=' + text;
  }

  function showEditor(open) {
    editor.hidden = !open;
    choices.hidden = open;
    intro.hidden = open;
    title.textContent = open ? active.dataset.question : initialTitle;
    const target = open ? title : active;
    target.focus({preventScroll: true});
    box.scrollIntoView({block: 'start', behavior: 'instant'});
  }

  choices.addEventListener('click', event => {
    const choice = event.target.closest('button');
    if (!choice) return;
    active = choice;
    message.value = drafts.get(choice) ?? choice.dataset.draft;
    updateLinks();
    showEditor(true);
  });

  message.addEventListener('input', updateLinks);
  back.addEventListener('click', () => {
    drafts.set(active, message.value);
    showEditor(false);
  });

  choices.hidden = false;
  intro.hidden = false;
})();
