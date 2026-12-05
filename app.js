
const $ = id => document.getElementById(id);

const p = $('progress');
const q = $('q');

let tab = 'すべて';

for (let i = 0; i <= titles.length; i++) {
  p.add(new Option(
    i ? `第${i}話まで` : '未読',
    i
  ));
}

try {
  p.value = localStorage.getItem('yoru-progress') || '0';
} catch {}

const tabs = [
  'すべて',
  '各話',
  '人物',
  '能力',
  '世界観',
  '相関図',
  '伏線・考察'
];

function render() {
  let n = Number(p.value);

  $('bar').max = titles.length;
  $('bar').value = n;

  $('nav').replaceChildren(
    ...tabs.map(t => {
      let b = document.createElement('button');

      b.textContent = t;
      b.className = t === tab ? 'active' : '';

      b.onclick = () => {
        tab = t;
        render();
      };

      return b;
    })
  );

  let items = records.filter(r =>
    r.ep <= n &&
    (tab === 'すべて' || r.type === tab) &&
    `${r.title} ${r.body}`
      .toLowerCase()
      .includes(q.value.toLowerCase())
  );

  $('content').replaceChildren(
    ...items.map(r => {
      let a = document.createElement('article');
      let h = document.createElement('h3');
      let s = document.createElement('small');
      let b = document.createElement('p');
      let l = document.createElement('a');

      s.textContent = `${r.type} · 第${r.ep}話`;
      h.textContent = r.title;
      b.textContent = r.body;

      l.href =
        `https://ncode.syosetu.com/n1004kb/${r.ep}/`;

      l.textContent = '出典：原作第' + r.ep + '話';

      a.append(s,h,b,l);

      return a;
    })
  );

  if (!items.length) {
    $('content').textContent =
      '表示できる情報がありません。読了話数や検索条件を確認してください。';
  }
}

p.onchange = () => {
  try {
    localStorage.setItem('yoru-progress',p.value);
  } catch {}

  render();
};

q.oninput = render;

render();
