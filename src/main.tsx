import './index.css';

const root = document.getElementById('root');

function addCopyButtons() {
  if (!navigator.clipboard) return;
  for (const pre of document.querySelectorAll<HTMLPreElement>('pre[data-copy], .docs-content pre')) {
    const block = document.createElement('div');
    block.className = 'code-block';
    const bar = document.createElement('div');
    bar.className = 'code-bar';
    const label = document.createElement('span');
    label.textContent = pre.dataset.copy || 'Code';
    const status = document.createElement('span');
    status.className = 'copy-status';
    status.setAttribute('role', 'status');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', `Copy ${label.textContent.toLowerCase()}`);
    button.addEventListener('click', async () => {
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(pre.textContent ?? '');
        status.textContent = 'Copied';
      } catch {
        status.textContent = 'Copy failed. Select the text.';
      }
    });
    pre.before(block);
    bar.append(label, status, button);
    block.append(bar, pre);
  }
}

async function initialize() {
  if (import.meta.env.DEV && root && !root.hasChildNodes()) {
    const { renderDev } = await import('./dev');
    await renderDev(root);
    const anchor = window.location.hash.slice(1);
    document.getElementById(anchor)?.scrollIntoView();
  }
  addCopyButtons();
}

void initialize();
