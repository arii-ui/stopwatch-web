/* LA TRIP 2026 — 旅のしおり */
(function () {
  'use strict';

  /* ---------- 持ち物チェックリスト（localStorage で永続化） ---------- */
  var STORE_KEY = 'la-trip-2026:packing';
  var list = document.getElementById('checklist');
  var progress = document.getElementById('pack-progress');
  var resetBtn = document.getElementById('pack-reset');
  var boxes = list ? Array.prototype.slice.call(list.querySelectorAll('input[data-pack]')) : [];

  function readStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeStore(ids) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(ids));
    } catch (e) {
      /* プライベートブラウズなど。保存できなくても表示は壊さない */
    }
  }

  function renderProgress() {
    if (!progress) return;
    var done = boxes.filter(function (b) { return b.checked; }).length;
    progress.textContent = done + ' / ' + boxes.length + ' 完了';
  }

  function persist() {
    writeStore(boxes.filter(function (b) { return b.checked; })
                    .map(function (b) { return b.dataset.pack; }));
  }

  if (boxes.length) {
    var saved = readStore();
    boxes.forEach(function (b) {
      b.checked = saved.indexOf(b.dataset.pack) !== -1;
      b.addEventListener('change', function () { persist(); renderProgress(); });
    });
    renderProgress();

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        boxes.forEach(function (b) { b.checked = false; });
        persist();
        renderProgress();
      });
    }
  }

  /* ---------- 出発までのカウントダウン ---------- */
  var countdown = document.getElementById('countdown');
  if (countdown) {
    // 閲覧端末の「今日」を基準に、9/4 までの残り日数を数える
    var TRIP_START = '2026-09-04';
    var TRIP_END   = '2026-09-06';

    function today() {
      var n = new Date();
      return [n.getFullYear(),
              ('0' + (n.getMonth() + 1)).slice(-2),
              ('0' + n.getDate()).slice(-2)].join('-');
    }
    function toUTC(ymd) {
      var d = ymd.split('-');
      return Date.UTC(+d[0], +d[1] - 1, +d[2]);
    }

    var now = today();
    if (now > TRIP_END) {
      countdown.textContent = 'また行こう';
    } else if (now >= TRIP_START) {
      countdown.textContent = '🎉 旅の最中';
    } else {
      var days = Math.round((toUTC(TRIP_START) - toUTC(now)) / 86400000);
      countdown.textContent = '9/4まで あと' + days + '日';
    }
  }

  /* ---------- タブバーの現在地表示 ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabbar a[data-tab]'));
  if (tabs.length && 'IntersectionObserver' in window) {
    var visible = Object.create(null);

    function highlight() {
      var current = null;
      for (var i = 0; i < tabs.length; i++) {
        var id = tabs[i].dataset.tab;
        if (visible[id]) { current = id; break; }
      }
      tabs.forEach(function (t) {
        if (t.dataset.tab === current) {
          t.setAttribute('aria-current', 'true');
        } else {
          t.removeAttribute('aria-current');
        }
      });
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });
      highlight();
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    tabs.forEach(function (t) {
      var section = document.getElementById(t.dataset.tab);
      if (section) observer.observe(section);
    });
  }
})();
