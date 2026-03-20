function createProgress({ value = 60, animated = false, hidden = false } = {}) {
  const root = document.createElement('div');
  root.className = 'progress';

  const size = 120;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);

  const bg = document.createElementNS(svgNS, 'circle');
  bg.setAttribute('class', 'bg');
  bg.setAttribute('cx', cx);
  bg.setAttribute('cy', cy);
  bg.setAttribute('r', radius);

  const val = document.createElementNS(svgNS, 'circle');
  val.setAttribute('class', 'value');
  val.setAttribute('cx', cx);
  val.setAttribute('cy', cy);
  val.setAttribute('r', radius);

  val.style.strokeDasharray = circumference;
  val.style.strokeDashoffset = circumference;

  svg.appendChild(bg);
  svg.appendChild(val);
  root.appendChild(svg);

  function setValue(v) {
    const clamped = Math.max(0, Math.min(100, v));
    const offset = circumference * (1 - clamped / 100);
    val.style.strokeDashoffset = offset;
  }

  function setAnimated(a) {
    root.classList.toggle('animated', a);
  }

  function setHidden(h) {
    root.classList.toggle('hidden', h);
  }

  setValue(value);
  setAnimated(animated);
  setHidden(hidden);

  return {
    el: root,
    setValue,
    setAnimated,
    setHidden
  };
}

const progress = createProgress({ value: 60 });
document.getElementById('progress-root').appendChild(progress.el);

document.getElementById('value').addEventListener('input', (e) => {
  let v = Number(e.target.value);

  if (isNaN(v)) v = 0;
  if (v > 100) v = 100;
  if (v < 0) v = 0;

  e.target.value = v;
  progress.setValue(v);
});

document.getElementById('animate').addEventListener('change', (e) => {
  progress.setAnimated(e.target.checked);
});

document.getElementById('hide').addEventListener('change', (e) => {
  progress.setHidden(e.target.checked);
});