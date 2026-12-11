const PRICE = 10000;
let buyers = [];
// Emojis escritos como códigos Unicode para que ningún archivo o servidor los dañe
document.getElementById('t').value =
  'Hola {nombre} \u{1F44B} Te recuerdo de la rifa navide\u00f1a: tienes {numeros}, a $10.000 cada uno. Total a pagar: ${total}.\n' +
  'Puedes transferir por Nequi o Llave al 310 695 9348.\n' +
  'La rifa juega el lunes 28 de diciembre de 2026 con la Loter\u00eda de Cundinamarca. \u00a1Gracias y mucha suerte! \u{1F340}';

function fmtNums(a){
  const t = a.map(n => 'el número ' + n);
  if (a.length === 1) return t[0];
  return 'los números ' + a.join(', ').replace(/, ([^,]*)$/, ' y $1');
}
function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); }
function phoneOf(raw){
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('57')) return d;
  if (d.length === 10) return '57' + d;
  return null;
}

document.getElementById('f').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  const sumEl = document.getElementById('sum');
  if (typeof XLSX === 'undefined') { sumEl.textContent = 'No cargó la librería para leer Excel. Revisa tu internet y recarga la página.'; return; }
  let wb;
  try {
    wb = XLSX.read(await file.arrayBuffer(), {type: 'array'});
  } catch (err) { sumEl.textContent = 'No pude leer el archivo: ' + err.message; return; }
  e.target.value = '';
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header: 1, raw: false, defval: ''}).slice(2);
  const map = new Map();
  let paid = 0, sold = 0;
  const paidBy = new Map();
  const isPaid = v => { const s = String(v).trim().toLowerCase(); return s !== '' && !['no','n','❌','✗','✘','0','pendiente','falta','debe'].includes(s); };
  rows.forEach(r => {
    const num = String(r[0]).trim().padStart(2, '0');
    const name = String(r[1]).trim();
    if (!name || !/^\d{1,2}$/.test(num)) return;
    sold++;
    if (isPaid(r[3])) { paid++; paidBy.set(name, [...(paidBy.get(name) || []), num]); return; }
    const key = String(r[2]).replace(/\D/g, '') || name.toLowerCase();
    if (!map.has(key)) map.set(key, {name, contact: r[2], nums: []});
    map.get(key).nums.push(num);
  });
  buyers = [...map.values()];
  const owed = buyers.reduce((s, b) => s + b.nums.length, 0) * PRICE;
  document.getElementById('sum').textContent =
    `${file.name}: ${sold} números vendidos · ${paid} pagados · ${buyers.length} personas por recordar · pendiente: $${owed.toLocaleString('es-CO')}`;
  document.getElementById('paid').textContent =
    'Ya pagaron (no aparecen abajo): ' + ([...paidBy].map(([n, a]) => `${n} (${a.join(', ')})`).join(' · ') || 'nadie');
  render();
});
document.getElementById('t').addEventListener('input', render);

function render(){
  const tpl = document.getElementById('t').value;
  const box = document.getElementById('list');
  box.innerHTML = '';
  buyers.forEach(b => {
    const total = (b.nums.length * PRICE).toLocaleString('es-CO');
    const msg = tpl.replace('{nombre}', cap(b.name.split(/\s+/)[0]))
      .replace('{numeros}', fmtNums(b.nums)).replace('{total}', total);
    const ph = phoneOf(b.contact);
    const d = document.createElement('div');
    d.className = 'card row';
    d.innerHTML = `<div class="who"><b></b><span></span></div>`;
    d.querySelector('b').textContent = b.name;
    d.querySelector('span').textContent = `${b.nums.join(', ')} · $${total}`;
    if (ph) {
      const a = document.createElement('a');
      a.className = 'btn'; a.target = '_blank'; a.rel = 'noopener';
      a.href = `https://api.whatsapp.com/send?phone=${ph}&text=${encodeURIComponent(msg)}`;
      a.textContent = 'Enviar';
      a.onclick = () => a.classList.add('done');
      d.appendChild(a);
    } else {
      const s = document.createElement('span');
      s.className = 'bad'; s.textContent = 'Celular inválido';
      d.appendChild(s);
    }
    box.appendChild(d);
  });
}
