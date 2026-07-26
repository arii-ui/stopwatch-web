// シンプルなストップウォッチ
// 時間の真実は performance.now() が持ち、描画は requestAnimationFrame が担当する。
// setInterval の呼び出し回数で時間を数えないこと（非アクティブタブで間引かれてズレるため）。

const el = {
  time: document.getElementById('main-time'),
  ms: document.getElementById('main-ms'),
  toggle: document.getElementById('toggle'),
  lap: document.getElementById('lap'),
  reset: document.getElementById('reset'),
  laps: document.getElementById('laps'),
};

let running = false;
let accumulated = 0;   // 停止までに積み上がった経過ms
let startedAt = 0;     // 直近スタート時の performance.now()
let rafId = null;
let laps = [];         // 各ラップ時点の累計経過ms

const elapsed = () =>
  running ? accumulated + (performance.now() - startedAt) : accumulated;

/** ms を "MM:SS" / "H:MM:SS" と ".cc"（1/100秒）に分けて返す */
function format(ms) {
  const total = Math.max(0, Math.floor(ms));
  const cs = Math.floor((total % 1000) / 10);
  const s = Math.floor(total / 1000) % 60;
  const m = Math.floor(total / 60000) % 60;
  const h = Math.floor(total / 3600000);
  const pad = (n) => String(n).padStart(2, '0');
  return {
    main: h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`,
    ms: `.${pad(cs)}`,
  };
}

const formatFull = (ms) => {
  const f = format(ms);
  return f.main + f.ms;
};

function render() {
  const f = format(elapsed());
  // 変化したときだけ書き込む（毎フレームの無駄な DOM 更新を避ける）
  if (el.time.textContent !== f.main) el.time.textContent = f.main;
  if (el.ms.textContent !== f.ms) el.ms.textContent = f.ms;
}

function tick() {
  render();
  rafId = requestAnimationFrame(tick);
}

function start() {
  running = true;
  startedAt = performance.now();
  el.toggle.textContent = 'ストップ';
  el.toggle.classList.add('running');
  el.lap.disabled = false;
  el.reset.disabled = false;
  document.title = '⏱ 計測中 — Stopwatch';
  tick();
}

function stop() {
  accumulated = elapsed();
  running = false;
  cancelAnimationFrame(rafId);
  rafId = null;
  el.toggle.textContent = '再開';
  el.toggle.classList.remove('running');
  el.lap.disabled = true;
  document.title = 'Stopwatch — シンプルなストップウォッチ';
  render();
}

function reset() {
  if (running) stop();
  accumulated = 0;
  laps = [];
  el.toggle.textContent = 'スタート';
  el.lap.disabled = true;
  el.reset.disabled = true;
  el.laps.innerHTML = '';
  render();
}

function addLap() {
  if (!running) return;
  laps.push(elapsed());
  renderLaps();
  el.laps.scrollTop = 0;
}

function renderLaps() {
  // 各ラップの区間タイム（前ラップとの差）
  const deltas = laps.map((total, i) => total - (i > 0 ? laps[i - 1] : 0));
  let best = -1, worst = -1;
  if (deltas.length > 1) {
    best = deltas.indexOf(Math.min(...deltas));
    worst = deltas.indexOf(Math.max(...deltas));
  }

  // 新しいラップが上に来るよう逆順で描画
  el.laps.innerHTML = laps
    .map((total, i) => {
      const cls = i === best ? 'best' : i === worst ? 'worst' : '';
      return `<li class="${cls}">
        <span class="no">Lap ${i + 1}</span>
        <span class="delta">${formatFull(deltas[i])}</span>
        <span class="split">${formatFull(total)}</span>
      </li>`;
    })
    .reverse()
    .join('');
}

el.toggle.addEventListener('click', () => (running ? stop() : start()));
el.lap.addEventListener('click', addLap);
el.reset.addEventListener('click', reset);

document.addEventListener('keydown', (e) => {
  if (e.target.matches('button')) e.target.blur();
  if (e.code === 'Space') {
    e.preventDefault();
    running ? stop() : start();
  } else if (e.key === 'l' || e.key === 'L') {
    addLap();
  } else if (e.key === 'r' || e.key === 'R') {
    reset();
  }
});

render();
