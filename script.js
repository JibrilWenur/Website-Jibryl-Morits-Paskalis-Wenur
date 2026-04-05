'use strict';

function isScientific(s) {
  s = s.trim().replace(/\s/g, '');
  if (/^-?[1-9](\.\d+)?[xX]10\^[+-]?\d+$/.test(s)) return true;
  return /^-?[1-9](\.\d+)?[eE][+-]?\d+$/.test(s);
}

function run() {
  const raw = document.getElementById('inp').value.trim();
  const echo = document.getElementById('echo');
  const rright = document.getElementById('rright');
  const schip = document.getElementById('schip');
  const vword = document.getElementById('vword');
  const vsub = document.getElementById('vsub');

  if (!raw) {
    echo.textContent = '---';
    rright.className = 'scouter-glass';
    schip.textContent = 'STANDBY';
    schip.style.backgroundColor = '#555';
    vword.innerHTML = 'WAITING...';
    vword.className = 'verdict-text';
    vsub.textContent = 'Input a number to detect energy';
    return;
  }

  const ok = isScientific(raw);
  echo.textContent = raw;

  rright.classList.add('ki-shake');
  setTimeout(() => rright.classList.remove('ki-shake'), 300);

  if (ok) {
    rright.className = 'scouter-glass ssj-aura';
    schip.textContent = 'MATCH FOUND';
    schip.style.backgroundColor = '#1a9a1a';
    vword.className = 'verdict-text valid-text';
    vword.innerHTML = '<span class="dragon-ball">🐉</span> VALID!';
    
    const n = parseFloat(raw.replace(/[xX]10\^/, 'e'));
    vsub.textContent = 'CALCULATED: ' + n.toLocaleString('id-ID');
  } else {
    rright.className = 'scouter-glass danger-aura';
    schip.textContent = 'ERROR FORMAT';
    schip.style.backgroundColor = '#cc0000';
    vword.className = 'verdict-text invalid-text';
    vword.innerHTML = '💥 INVALID!';
    
    const n2 = parseFloat(raw);
    vsub.textContent = isNaN(n2) ? 'UNREADABLE DATA' : 'DID YOU MEAN: ' + n2.toExponential(1);
  }
}

function tryEx(v) {
  document.getElementById('inp').value = v;
  run();
}

document.getElementById('inp').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') run();
});