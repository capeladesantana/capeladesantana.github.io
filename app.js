{
const C = CONTEUDO, $ = id => document.getElementById(id);
const el = (tag, texto, classe) => { const e = document.createElement(tag); if (texto) e.textContent = texto; if (classe) e.className = classe; return e; };
const link = (texto, href) => { const a = el('a', texto); a.href = href; a.target = '_blank'; a.rel = 'noopener'; return a; };

/* Horários, avisos, contato e fotos */
const horarios = l => {
  const ok = l.filter(([, dia, hora]) => dia || hora);
  $('sem-horarios').hidden = ok.length > 0; $('lista-horarios').hidden = !ok.length;
  $('lista-horarios').replaceChildren(...ok.map(([nome, dia, hora]) => { const r = el('li'); r.append(el('strong', nome), el('span', dia), el('b', hora)); return r; }));
};
const avisos = l => {
  $('avisos').hidden = !l.length;
  $('lista-avisos').replaceChildren(...l.map(([data, titulo, texto]) => { const r = el('li'); if (data) r.append(el('span', data, 'data')); r.append(el('h3', titulo), el('p', texto)); return r; }));
};
const lerCSV = s => {
  const linhas = [[]]; let c = '', aspas = false;
  for (let i = 0; i < s.length; i++) {
    const k = s[i];
    if (aspas) { if (k !== '"') c += k; else if (s[i + 1] === '"') { c += k; i++; } else aspas = false; }
    else if (k === '"') aspas = true;
    else if (k === ',') { linhas.at(-1).push(c.trim()); c = ''; }
    else if (k === '\n') { linhas.at(-1).push(c.trim()); c = ''; linhas.push([]); }
    else if (k !== '\r') c += k;
  }
  linhas.at(-1).push(c.trim());
  return linhas.slice(1).filter(l => l.some(Boolean)).map(l => [l[0] || '', l[1] || '', l[2] || '']);
};
const planilha = (url, mostra) => url && fetch(url).then(r => { if (!r.ok) throw Error(r.status); return r.text(); }).then(t => { const l = lerCSV(t); if (l.length || mostra === avisos) mostra(l); }).catch(e => console.warn('Planilha não carregou:', e));
horarios(C.horarios); avisos(C.avisos);
planilha(C.planilhaHorarios, horarios); planilha(C.planilhaAvisos, avisos);

const contato = (id, a) => a ? $(id).append(a) : $(id).parentElement.remove();
contato('endereco', C.endereco && link(C.endereco, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.endereco)));
contato('whatsapp', C.whatsapp && link(C.whatsapp.replace(/^55(\d\d)(\d+)(\d{4})$/, '($1) $2-$3'), 'https://wa.me/' + C.whatsapp));
if (C.fotoCapa) { const i = el('img'); i.src = C.fotoCapa; i.alt = 'Capela de Sant\'Ana e São Joaquim'; $('painel').replaceChildren(i); }
if (C.historia) { $('historia').hidden = false; $('texto-historia').append(...C.historia.trim().split(/\n\s*\n/).map(p => el('p', p.trim()))); }
$('fotos').hidden = !C.fotos.length;
$('galeria').append(...C.fotos.map(([src, legenda]) => { const f = el('figure'), i = el('img'); i.src = src; i.alt = legenda; f.append(i, el('figcaption', legenda)); return f; }));

/* Calendário litúrgico (datas como são celebradas no Brasil) */
const D = (a, m, d) => new Date(a, m - 1, d), mais = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const pascoa = a => { const g = a % 19, c = a / 100 | 0, h = (c - (c >> 2) - ((8 * c + 13) / 25 | 0) + 19 * g + 15) % 30, i = h - (h / 28 | 0) * (1 - (29 / (h + 1) | 0) * ((21 - g) / 11 | 0)), j = (a + (a >> 2) + i + 2 - c + (c >> 2)) % 7, l = i - j, m = 3 + ((l + 40) / 44 | 0); return D(a, m, l + 28 - 31 * (m >> 2)); };
const advento = a => { const v = D(a, 12, 24); return mais(v, -v.getDay() - 21); };
const epifania = a => { const d = D(a, 1, 2); return mais(d, (7 - d.getDay()) % 7); };
const batismo = a => { const e = epifania(a); return mais(e, e.getDate() > 6 ? 1 : 7); };
const familia = a => { const n = D(a, 12, 25).getDay(); return n ? D(a, 12, 32 - n) : D(a, 12, 30); };
const domingo = d => mais(d, (7 - d.getDay()) % 7);
const santos = a => { const d = D(a, 11, 1); return d.getDay() === 6 ? d : domingo(d); };
const BR = ['branco', '#fff'], VM = ['vermelho', '#e0444c'], RX = ['roxo', '#a07ad6'], VD = ['verde', '#3fb871'];
const festas = a => { const p = pascoa(a); return [
  [D(a, 1, 1), 'Santa Maria, Mãe de Deus', BR], [epifania(a), 'Epifania do Senhor', BR], [batismo(a), 'Batismo do Senhor', BR],
  [mais(p, -46), 'Quarta-feira de Cinzas', RX], [mais(p, -7), 'Domingo de Ramos', VM], [mais(p, -3), 'Quinta-feira Santa', BR], [mais(p, -2), 'Sexta-feira da Paixão', VM],
  [mais(p, -1), 'Vigília Pascal', BR], [p, 'Páscoa do Senhor', BR], [mais(p, 42), 'Ascensão do Senhor', BR], [mais(p, 49), 'Pentecostes', VM], [mais(p, 56), 'Santíssima Trindade', BR],
  [mais(p, 60), 'Corpus Christi', BR], [domingo(D(a, 6, 28)), 'São Pedro e São Paulo', VM], [D(a, 7, 26), 'Sant\'Ana e São Joaquim', BR, 1], [domingo(D(a, 8, 15)), 'Assunção de Nossa Senhora', BR],
  [D(a, 8, 20), 'São Bernardo de Claraval, padroeiro da paróquia', BR], [D(a, 10, 12), 'Nossa Senhora Aparecida', BR], [santos(a), 'Todos os Santos', BR], [D(a, 11, 2), 'Finados', RX],
  [mais(advento(a), -7), 'Cristo Rei do Universo', BR], [advento(a), 'Início do Advento', RX], [D(a, 12, 8), 'Imaculada Conceição', BR], [D(a, 12, 25), 'Natal do Senhor', BR], [familia(a), 'Sagrada Família', BR]]; };
const tempo = d => { const a = d.getFullYear(), p = pascoa(a);
  if (d >= D(a, 12, 25) || d <= batismo(a)) return ['Tempo do Natal', ...BR];
  if (d >= advento(a)) return ['Tempo do Advento', ...RX];
  if (d < mais(p, -46)) return ['Tempo Comum', ...VD];
  if (d < mais(p, -3)) return ['Quaresma', ...RX];
  if (d < p) return ['Tríduo Pascal', ...BR];
  if (d <= mais(p, 49)) return ['Tempo Pascal', ...BR];
  return ['Tempo Comum', ...VD]; };
const n = new Date(), hoje = D(n.getFullYear(), n.getMonth() + 1, n.getDate()), ano = hoje.getFullYear();
const fmt = (d, o) => d.toLocaleDateString('pt-BR', o).replace(/(^|\D)1 de /, '$1' + '1º de '), dias = d => Math.round((d - hoje) / 864e5), maiuscula = s => s[0].toUpperCase() + s.slice(1);
const agenda = [...festas(ano), ...festas(ano + 1)].filter(f => f[0] >= hoje).sort((x, y) => x[0] - y[0]);
const doDia = agenda.filter(f => dias(f[0]) === 0), proximas = agenda.filter(f => dias(f[0]) > 0), t = tempo(hoje);
$('hoje-data').textContent = maiuscula(fmt(hoje, { weekday: 'long', day: 'numeric', month: 'long' }));
$('hoje-tempo').textContent = doDia.length ? doDia[0][1] : t[0];
const cor = doDia.length ? doDia[0][2] : [t[1], t[2]];
$('hoje-cor').textContent = (doDia.length ? t[0] + ', cor litúrgica: ' : 'Cor litúrgica: ') + cor[0];
$('cor').style.background = cor[1];
const falta = k => k === 1 ? 'Amanhã' : 'Em ' + k + ' dias';
$('calendario').append(...proximas.slice(0, 5).map(([d, nome]) => { const r = el('li'), q = el('time'); q.dateTime = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  q.append(el('b', String(d.getDate())), el('span', fmt(d, { month: 'long' }))); const x = el('div'); x.append(el('strong', nome), el('span', /-feira|Domingo|Vigília/.test(nome) ? falta(dias(d)) : maiuscula(fmt(d, { weekday: 'long' })))); r.append(q, x); return r; }));
const f = agenda.find(x => x[3]), k = dias(f[0]);
$('conta-n').textContent = k || 'Hoje';
$('conta-t').textContent = k ? (k === 1 ? 'dia' : 'dias') + ' para a festa dos padroeiros' : 'é a festa dos padroeiros';
$('conta-d').textContent = maiuscula(fmt(f[0], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));

/* Topo fica sólido ao rolar */
const rola = () => $('topo').classList.toggle('solido', scrollY > 40);
addEventListener('scroll', rola, { passive: true }); rola();

/* Menu do celular fecha ao escolher uma seção ou com Esc */
const menu = $('menu');
menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
}
