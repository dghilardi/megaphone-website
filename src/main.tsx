import './index.css';

const root = document.getElementById('root');

async function initialize() {
  if (import.meta.env.DEV && root && !root.hasChildNodes()) {
    const { renderDev } = await import('./dev');
    await renderDev(root);
    const anchor = window.location.hash.slice(1);
    document.getElementById(anchor)?.scrollIntoView();
  }

  const diagram = document.querySelector('[data-delivery-diagram]');
  if (diagram && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.7) return;
      diagram.classList.add('flow-playing');
      observer.disconnect();
    }, { threshold: 0.7 });
    observer.observe(diagram);
  }

  const button = document.querySelector<HTMLButtonElement>('[data-copy-command]');
  const command = document.getElementById('docker-command');
  const status = document.getElementById('copy-status');
  if (!button || !command || !status || !navigator.clipboard) return;

  button.hidden = false;
  button.addEventListener('click', async () => {
    status.textContent = '';
    status.classList.remove('sr-only');
    status.classList.add('copy-status');
    try {
      await navigator.clipboard.writeText(command.textContent ?? '');
      status.textContent = 'Command copied.';
    } catch {
      status.textContent = 'Could not copy. Select the command to copy it manually.';
    }
  });
}

void initialize();
