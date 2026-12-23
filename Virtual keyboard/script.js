const out = document.getElementById('out');
const keyboard = document.getElementById('keyboard');
let shift = false;
let caps = false;

// Each key is [physical key code, normal character, shifted character]
const chars = (codes, normal, shifted) => codes.map((c, i) => [c, normal[i], shifted[i]]);
const letters = s => [...s].map(l => ['Key' + l.toUpperCase(), l, l.toUpperCase()]);

const rows = [
  [...chars(['Backquote', ...[...'1234567890'].map(n => 'Digit' + n), 'Minus', 'Equal'],
    '`1234567890-=', '~!@#$%^&*()_+'), ['Backspace', 'Backspace']],
  [...letters('qwertyuiop'), ...chars(['BracketLeft', 'BracketRight', 'Backslash'], '[]\\', '{}|')],
  [['CapsLock', 'Caps Lock'], ...letters('asdfghjkl'), ...chars(['Semicolon', 'Quote'], ";'", ':"'), ['Enter', 'Enter']],
  [['ShiftLeft', 'Shift'], ...letters('zxcvbnm'), ...chars(['Comma', 'Period', 'Slash'], ',./', '<>?'), ['ShiftRight', 'Shift']],
  [['Space', 'Space']]
];

for (const row of rows) {
  const div = document.createElement('div');
  div.className = 'row';
  for (const [code, normal, shifted] of row) {
    const key = document.createElement('button');
    key.type = 'button';
    key.className = 'key' + (shifted ? '' : code === 'Space' ? ' space' : ' wide');
    key.dataset.code = code;
    if (shifted) {
      key.dataset.normal = normal;
      key.dataset.shifted = shifted;
    }
    key.textContent = normal;
    div.append(key);
  }
  keyboard.append(div);
}

// Show the characters that the keys will type right now
function refresh() {
  keyboard.querySelectorAll('[data-normal]').forEach(key => {
    const isLetter = key.dataset.code.startsWith('Key');
    const upper = isLetter ? shift !== caps : shift;
    key.textContent = upper ? key.dataset.shifted : key.dataset.normal;
  });
  keyboard.querySelectorAll('[data-code^="Shift"]').forEach(k => {
    k.classList.toggle('on', shift);
    k.setAttribute('aria-pressed', shift);
  });
  const capsKey = keyboard.querySelector('[data-code="CapsLock"]');
  capsKey.classList.toggle('on', caps);
  capsKey.setAttribute('aria-pressed', caps);
}

function updateCount() {
  const n = out.value.length;
  document.getElementById('count').textContent = n + (n === 1 ? ' character' : ' characters');
}

// Insert text at the cursor, replacing any selection
function insert(text) {
  out.setRangeText(text, out.selectionStart, out.selectionEnd, 'end');
}

function backspace() {
  let start = out.selectionStart;
  const end = out.selectionEnd;
  if (start === end && start > 0) {
    // Remove a whole emoji, not half of it
    start -= [...out.value.slice(0, start)].pop().length;
  }
  out.setRangeText('', start, end, 'end');
}

// Keep the cursor in the text box when a key is clicked
keyboard.addEventListener('mousedown', e => e.preventDefault());

keyboard.addEventListener('click', e => {
  const key = e.target.closest('.key');
  if (!key) return;
  const code = key.dataset.code;

  if (code === 'CapsLock') caps = !caps;
  else if (code.startsWith('Shift')) shift = !shift;
  else {
    if (code === 'Backspace') backspace();
    else if (code === 'Enter') insert('\n');
    else if (code === 'Space') insert(' ');
    else insert(key.textContent);
    shift = false; // Shift works for one key only
  }
  refresh();
  updateCount();
});

// Light up the matching key when the real keyboard is used
function highlight(e, down) {
  const key = keyboard.querySelector(`[data-code="${e.code}"]`);
  if (key) key.classList.toggle('pressed', down);
  const state = e.getModifierState('CapsLock');
  if (state !== caps || e.key === 'Shift') {
    caps = state;
    shift = e.key === 'Shift' ? down : shift;
    refresh();
  }
}
document.addEventListener('keydown', e => highlight(e, true));
document.addEventListener('keyup', e => highlight(e, false));
window.addEventListener('blur', () =>
  keyboard.querySelectorAll('.pressed').forEach(k => k.classList.remove('pressed')));

out.addEventListener('input', updateCount);

document.getElementById('clear').addEventListener('click', () => {
  out.value = '';
  updateCount();
  out.focus();
});

document.getElementById('copy').addEventListener('click', async e => {
  const button = e.target;
  try {
    await navigator.clipboard.writeText(out.value);
    button.textContent = 'Copied';
  } catch {
    out.select();
    button.textContent = 'Press Ctrl+C to copy';
  }
  setTimeout(() => (button.textContent = 'Copy text'), 2000);
});
