// Level exam, shared by every language app.
//  · mode 'battle'    — story mode: the level's temple. Each round is a duel with one of your friends; right answers hit them,
//                       mistakes hit you. Win every round (score ≥ 70 %) to earn the level's medal.
//  · mode 'exam'      — study mode: the same exam with a plain, serious look.
//  · mode 'placement' — at sign-up, to start at a higher level: the final exam of the level below it.
// Five parts: vocabulary · writing · dictation · listening · reading. Questions come from the level's own data
// (vocabulary, lesson exercises, readings), so every level and language gets its exam with no extra content.

const PASS = 0.7;
const SECTIONS = [['vocab', 6], ['write', 4], ['dict', 3], ['listen', 4], ['read', 3]];
const TX = {
  vocab: { es: 'Vocabulario', en: 'Vocabulary', ja: '語彙', zh: '词汇', ko: '어휘' },
  write: { es: 'Escritura', en: 'Writing', ja: '書き', zh: '书写', ko: '쓰기' },
  dict: { es: 'Dictado', en: 'Dictation', ja: 'ディクテーション', zh: '听写', ko: '받아쓰기' },
  listen: { es: 'Comprensión auditiva', en: 'Listening', ja: '聴解', zh: '听力', ko: '듣기' },
  read: { es: 'Lectura', en: 'Reading', ja: '読解', zh: '阅读', ko: '읽기' },
  qVocab: { es: '¿Qué significa?', en: 'What does it mean?', ja: '意味は？', zh: '是什么意思？', ko: '무슨 뜻이에요?' },
  qWrite: { es: 'Escribe la palabra con las piezas', en: 'Build the word from the pieces', ja: 'パーツで単語を書こう', zh: '用字块拼出这个词', ko: '조각으로 단어를 쓰세요' },
  qDict: { es: 'Escucha y ordena lo que oyes', en: 'Listen and put what you hear in order', ja: '聞こえた順に並べよう', zh: '听一听，按顺序排列', ko: '듣고 순서대로 놓으세요' },
  qListen: { es: 'Escucha: ¿qué significa?', en: 'Listen: what does it mean?', ja: '聞いて：意味は？', zh: '听一听：是什么意思？', ko: '듣고 뜻을 고르세요' },
  qRead: { es: 'Lee y responde', en: 'Read and answer', ja: '読んで答えよう', zh: '阅读并回答', ko: '읽고 답하세요' },
  again: { es: 'Otra vez', en: 'Play again', ja: 'もう一度', zh: '再听一遍', ko: '다시 듣기' },
  check: { es: 'Comprobar', en: 'Check', ja: 'チェック', zh: '检查', ko: '확인' },
  undo: { es: 'Borrar', en: 'Undo', ja: '戻す', zh: '撤销', ko: '지우기' },
  next: { es: 'Siguiente', en: 'Next', ja: '次へ', zh: '下一题', ko: '다음' },
  ok: { es: '¡Correcto!', en: 'Correct!', ja: '正解！', zh: '正确！', ko: '정답!' },
  no: { es: 'No es correcto. La respuesta era:', en: 'Not quite. The answer was:', ja: '不正解。正解は：', zh: '不对。正确答案：', ko: '틀렸어요. 정답:' },
  passed: { es: '¡Aprobado!', en: 'Passed!', ja: '合格！', zh: '通过了！', ko: '합격!' },
  failed: { es: 'Todavía no', en: 'Not yet', ja: 'まだまだ', zh: '还差一点', ko: '아직이에요' },
  need: { es: 'Necesitas un {p} % para aprobar.', en: 'You need {p}% to pass.', ja: '合格には{p}%必要です。', zh: '需要{p}%才能通过。', ko: '합격하려면 {p}%가 필요해요.' },
  score: { es: 'Puntuación', en: 'Score', ja: 'スコア', zh: '得分', ko: '점수' },
  vs: { es: 'contra', en: 'vs', ja: 'vs', zh: '对战', ko: 'vs' },
  round: { es: 'Ronda {n}', en: 'Round {n}', ja: '第{n}ラウンド', zh: '第{n}回合', ko: '{n}라운드' },
  win: { es: '¡{n} ha caído!', en: '{n} is defeated!', ja: '{n}に勝った！', zh: '你打败了{n}！', ko: '{n}을(를) 이겼어요!' },
  roundLost: { es: '{n} gana esta ronda… ¡sigue!', en: '{n} takes this round… keep going!', ja: 'このラウンドは{n}の勝ち…次へ！', zh: '这一回合{n}赢了……继续！', ko: '이번 라운드는 {n} 승리… 계속!' },
  lose: { es: 'Te has quedado sin fuerzas…', en: 'You are out of strength…', ja: '力尽きた…', zh: '你没有力气了……', ko: '힘이 다 떨어졌어요…' },
  medal: { es: 'Medalla de {l}', en: '{l} medal', ja: '{l}メダル', zh: '{l}奖牌', ko: '{l} 메달' },
  temple: { es: 'Templo de {l}', en: '{l} temple', ja: '{l}の寺', zh: '{l}寺庙', ko: '{l} 사원' },
  exam: { es: 'Examen final de {l}', en: '{l} final exam', ja: '{l} 修了試験', zh: '{l} 结业考试', ko: '{l} 최종 시험' },
  intro: { es: 'Tus amigos te esperan para comprobar todo lo que has aprendido en {l}. Gana a todos para conseguir la medalla.', en: 'Your friends are waiting to test everything you learned in {l}. Beat them all to earn the medal.', ja: '{l}で学んだことを友だちが試します。全員に勝ってメダルをもらおう。', zh: '朋友们在等你，检验你在{l}学到的一切。打败所有人就能拿到奖牌。', ko: '친구들이 {l}에서 배운 것을 시험해요. 모두 이기면 메달을 받아요.' },
  introExam: { es: '{n} preguntas en cinco partes: vocabulario, escritura, dictado, comprensión auditiva y lectura. Aprobado con un {p} %.', en: '{n} questions in five parts: vocabulary, writing, dictation, listening and reading. Pass mark {p}%.', ja: '語彙・書き・ディクテーション・聴解・読解の5部、{n}問。合格は{p}%。', zh: '五部分共{n}题：词汇、书写、听写、听力、阅读。{p}%及格。', ko: '어휘·쓰기·받아쓰기·듣기·읽기 5부분, {n}문제. {p}% 이상 합격.' },
  start: { es: 'Empezar', en: 'Start', ja: 'スタート', zh: '开始', ko: '시작' },
  leave: { es: 'Salir', en: 'Leave', ja: 'やめる', zh: '退出', ko: '나가기' },
  retry: { es: 'Volver a intentarlo', en: 'Try again', ja: 'もう一度挑戦', zh: '再试一次', ko: '다시 도전' },
  cont: { es: 'Continuar', en: 'Continue', ja: '続ける', zh: '继续', ko: '계속' },
  hear: { es: 'Escuchar', en: 'Listen', ja: '聞く', zh: '听', ko: '듣기' },
};

// medals earned, per app: { level: { score, at } }
export const medals = app => { try { return JSON.parse(localStorage.getItem(`idiomas_medals_${app}`)) || {}; } catch (e) { return {}; } };
export const hasMedal = (app, level) => !!medals(app)[level];
export function giveMedal(app, level, score) {
  const m = medals(app); if (!m[level] || (m[level].score || 0) < score) m[level] = { score, at: Date.now() };
  try { localStorage.setItem(`idiomas_medals_${app}`, JSON.stringify(m)); } catch (e) {}
}

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const graphemes = s => { try { return [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)].map(x => x.segment); } catch (e) { return [...s]; } };
const norm = s => String(s || '').replace(/[\s。．.,，、!！?？«»"“”'’]/g, '').toLowerCase();

// ---------- questions ----------
function build(o) {
  const L = m => (m && typeof m === 'object' ? (m[o.lang] || m.es || m.en || Object.values(m)[0]) : m) || '';
  const voc = o.vocab.filter(v => v.word && L(v.m)), Q = {};
  const reading = v => { const r = v.r || v.p || ''; return r && r !== v.word ? r : ''; };
  const meaning = v => L(v.m).split(/[;；]/)[0].trim();
  // vocabulary: word → meaning (distractors from the same level)
  Q.vocab = shuf(voc).slice(0, 6).map(v => {
    const opts = shuf([v, ...shuf(voc.filter(x => meaning(x) !== meaning(v))).slice(0, 3)]);
    return { k: 'choice', show: v.word, sub: reading(v), opts: opts.map(meaning), ok: opts.indexOf(v), say: v.word, answer: meaning(v) };
  });
  // writing: build the word from its pieces (characters / letters / syllables) plus a few strangers
  const pieceFrom = voc.flatMap(v => graphemes(v.word)).filter(g => g.trim());
  Q.write = shuf(voc.filter(v => { const n = graphemes(v.word).length; return n >= 2 && n <= 8 && !/\s/.test(v.word); })).slice(0, 4).map(v => {
    const parts = graphemes(v.word), extra = shuf(pieceFrom.filter(g => !parts.includes(g))).slice(0, Math.min(4, Math.max(2, 7 - parts.length)));
    return { k: 'tiles', clue: meaning(v), sub: o.showReading ? reading(v) : '', tiles: shuf([...parts, ...extra]), answer: v.word, join: '', say: v.word };
  });
  // sentences from the lessons, with their meaning: fill-in (completed), word order, multiple choice
  const sents = [];
  for (const u of o.units) for (const e of u.exercises || []) {
    if (e.type === 'fill' && e.sentence && e.blank && e.tr) sents.push({ t: e.sentence.replace('___', e.blank), m: L(e.tr) });
    if (e.type === 'order' && e.answer && Array.isArray(e.words) && e.words.length >= 3) {
      const p = L(e.prompt), inq = (p.match(/«([^»]+)»/) || [])[1];
      sents.push({ t: e.answer, m: inq || (/[:：]/.test(p) ? '' : p), words: e.words });
    }
  }
  const good = sents.filter(s => s.m && s.t.length <= 60), heard = good.filter(s => o.hasAudio(s.t));
  const pickSay = (list, n) => shuf(list.length >= n ? list : list.concat(good)).filter((s, i, a) => a.findIndex(x => x.t === s.t) === i).slice(0, n);
  // dictation: hear a sentence, rebuild it with its own word tiles
  const ord = sents.filter(s => s.words), ordHeard = ord.filter(s => o.hasAudio(s.t));
  Q.dict = (ordHeard.length >= 3 ? shuf(ordHeard) : shuf(ordHeard).concat(shuf(ord))).filter((s, i, a) => a.findIndex(x => x.t === s.t) === i).slice(0, 3).map(s => ({
    k: 'tiles', listen: s.t, tiles: shuf(s.words), answer: s.t, join: /[぀-ヿ一-鿿]/.test(s.t) ? '' : ' ', say: s.t, words: s.words,
  }));
  // listening: hear a sentence, pick its meaning
  Q.listen = pickSay(heard, 4).map(s => {
    const opts = shuf([s.m, ...shuf(good.filter(x => x.m !== s.m).map(x => x.m)).filter((m, i, a) => a.indexOf(m) === i).slice(0, 3)]);
    return { k: 'choice', listen: s.t, opts, ok: opts.indexOf(s.m), answer: s.m, say: s.t };
  });
  // reading: one of the level's texts, its first part and its questions
  const txt = shuf(o.texts.filter(t => (t.questions || []).length && (t.paragraphs || []).length))[0];
  Q.read = txt ? shuf(txt.questions).slice(0, 3).map(q => ({
    k: 'choice', text: txt.paragraphs.slice(0, 3).join('\n'), title: L(txt.title), q: L(q.q), opts: q.options, ok: q.answer, answer: q.options[q.answer], targetOpts: true,
  })) : [];
  return SECTIONS.map(([id, n]) => ({ id, qs: (Q[id] || []).slice(0, n) })).filter(s => s.qs.length);
}

// ---------- screen ----------
export async function runExam(root, o) {
  const T = (k, r = {}) => { let s = (TX[k] || {})[o.lang] || (TX[k] || {}).en || (TX[k] || {}).es || k; for (const [a, b] of Object.entries(r)) s = s.replace(`{${a}}`, b); return s; };
  style();
  const secs = build(o), total = secs.reduce((n, s) => n + s.qs.length, 0);
  const battle = o.mode === 'battle', foes = (o.foes || []).slice();
  const LT = o.LG ? ` lang="${o.LG}"` : '';
  let si = 0, qi = 0, right = 0, wrong = 0;
  const maxHurt = Math.max(1, Math.floor(total * (1 - PASS)));
  const foeOf = i => foes.length ? foes[i % foes.length] : null;
  let foeHp = 0;

  const intro = () => {
    const title = battle ? T('temple', { l: o.levelLabel }) : T('exam', { l: o.levelLabel });
    root.innerHTML = `<div class="ex fade ${battle ? 'ex-battle' : 'ex-plain'}">
      <div class="ex-hd">${battle ? '🏯' : '📝'} ${esc(title)}</div>
      ${battle ? `<div class="ex-foes">${secs.map((s, i) => { const f = foeOf(i); return f ? `<div class="ex-foe-mini"><span style="--c:${f.color || '#888'}">${f.img ? `<img src="${f.img}" alt="">` : '🙂'}</span><small>${esc(f.name)}</small><em>${T(s.id)}</em></div>` : ''; }).join('')}</div>` : ''}
      <p class="ex-p">${esc(battle ? T('intro', { l: o.levelLabel }) : T('introExam', { n: total, p: Math.round(PASS * 100) }))}</p>
      ${battle ? `<p class="ex-p small">${esc(T('need', { p: Math.round(PASS * 100) }))}</p>` : ''}
      <div class="ex-row"><button class="btn" id="ex-go">${T('start')} ▶</button><button class="btn btn-ghost" id="ex-out">${T('leave')}</button></div></div>`;
    root.querySelector('#ex-go').onclick = () => startSection();
    root.querySelector('#ex-out').onclick = () => { o.stop && o.stop(); o.onLeave && o.onLeave(); };
  };

  const startSection = () => {
    if (si >= secs.length) return finish();
    qi = 0; foeHp = secs[si].qs.length;
    const f = battle && foeOf(si);
    if (f) {
      root.innerHTML = `<div class="ex fade ex-battle"><div class="ex-vsbig"><span class="ex-av big" style="--c:${f.color || '#888'}">${f.img ? `<img src="${f.img}" alt="">` : '🙂'}</span>
        <div class="ex-hd">${T('round', { n: si + 1 })} · ${esc(T('vs'))} ${esc(f.name)}</div><div class="ex-p">${T(secs[si].id)}</div></div></div>`;
      f.say && f.say(0);
      setTimeout(() => { if (root.isConnected) ask(); }, 1600);
    } else ask();
  };

  const bars = () => {
    if (!battle) return `<div class="ex-prog"><i style="width:${Math.round(100 * (secs.slice(0, si).reduce((n, s) => n + s.qs.length, 0) + qi) / total)}%"></i></div>
      <div class="ex-sec">${T(secs[si].id)} · ${qi + 1}/${secs[si].qs.length}</div>`;
    const f = foeOf(si), me = o.hero || {};
    const hp = (n, m) => `<div class="ex-hp"><i style="width:${Math.max(0, 100 * n / m)}%"></i></div>`;
    return `<div class="ex-arena">
      <div class="ex-side foe"><span class="ex-av" style="--c:${(f && f.color) || '#888'}">${f && f.img ? `<img src="${f.img}" alt="">` : '🙂'}</span><div><b>${esc(f ? f.name : '')}</b>${hp(foeHp, secs[si].qs.length)}</div></div>
      <div class="ex-side me"><div><b>${esc(me.name || '')}</b>${hp(maxHurt + 1 - wrong, maxHurt + 1)}</div><span class="ex-av" style="--c:#24407a">${me.img ? `<img src="${me.img}" alt="">` : '🙂'}</span></div>
    </div><div class="ex-sec">${T(secs[si].id)} · ${qi + 1}/${secs[si].qs.length}</div>`;
  };

  const ask = () => {
    const sec = secs[si], q = sec.qs[qi];
    const head = { vocab: 'qVocab', write: 'qWrite', dict: 'qDict', listen: 'qListen', read: 'qRead' }[sec.id];
    let body = '';
    if (q.text) body += `<details class="ex-text" open><summary>${esc(q.title || '')}</summary><div${LT}>${esc(q.text).replace(/\n/g, '<br>')}</div></details><div class="ex-q">${esc(q.q)}</div>`;
    if (q.show) body += `<div class="ex-word"${LT}>${esc(q.show)}</div>${q.sub ? `<div class="ex-sub">${esc(q.sub)}</div>` : ''}`;
    if (q.clue) body += `<div class="ex-clue">${esc(q.clue)}</div>${q.sub ? `<div class="ex-sub"${LT}>${esc(q.sub)}</div>` : ''}`;
    if (q.listen) body += `<button class="btn btn-ghost ex-hear" id="ex-hear">🔊 ${T('hear')}</button>`;
    if (q.k === 'choice') body += `<div class="ex-opts">${q.opts.map((x, i) => `<button class="card ex-opt"${q.targetOpts ? LT : ''} data-i="${i}">${esc(x)}</button>`).join('')}</div>`;
    else body += `<div class="ex-build"${LT}></div><div class="ex-tiles"${LT}>${q.tiles.map((x, i) => `<button class="ex-tile" data-i="${i}">${esc(x)}</button>`).join('')}</div>
      <div class="ex-row"><button class="btn btn-ghost" id="ex-undo">↶ ${T('undo')}</button><button class="btn" id="ex-chk">${T('check')}</button></div>`;
    root.innerHTML = `<div class="ex fade ${battle ? 'ex-battle' : 'ex-plain'}">${bars()}<div class="ex-card card"><div class="ex-k">${T(head)}</div>${body}</div><div class="ex-res"></div></div>`;
    const hear = root.querySelector('#ex-hear');
    if (hear) { hear.onclick = () => o.speak(q.listen); setTimeout(() => root.isConnected && o.speak(q.listen), 350); }
    if (q.k === 'choice') root.querySelectorAll('.ex-opt').forEach(b => b.onclick = () => { root.querySelectorAll('.ex-opt').forEach(x => x.disabled = true); b.classList.add('picked'); done(+b.dataset.i === q.ok, b); });
    else {
      const picked = [];
      const draw = () => { root.querySelector('.ex-build').innerHTML = picked.map(i => `<span>${esc(q.tiles[i])}</span>`).join(q.join ? ' ' : '') || '&nbsp;';
        root.querySelectorAll('.ex-tile').forEach(b => b.classList.toggle('used', picked.includes(+b.dataset.i))); };
      root.querySelectorAll('.ex-tile').forEach(b => b.onclick = () => { if (!picked.includes(+b.dataset.i)) { picked.push(+b.dataset.i); draw(); } });
      root.querySelector('#ex-undo').onclick = () => { picked.pop(); draw(); };
      root.querySelector('#ex-chk').onclick = () => {
        const got = picked.map(i => q.tiles[i]).join(q.join);
        root.querySelectorAll('.ex-tile,#ex-undo,#ex-chk').forEach(x => x.disabled = true);
        done(norm(got) === norm(q.answer), root.querySelector('.ex-build'));
      };
      draw();
    }
  };

  const done = (ok, el) => {
    const q = secs[si].qs[qi];
    ok ? right++ : wrong++;
    if (battle) { if (ok) foeHp--; hit(ok); }
    if (el) el.classList.add(ok ? 'ok' : 'no');
    if (q.say && !ok) setTimeout(() => o.speak(q.say), 200);
    const res = root.querySelector('.ex-res');
    res.innerHTML = `${ok ? `<div class="ex-okmsg">✓ ${T('ok')}</div>` : `<div class="ex-nomsg">${T('no')} <b${q.targetOpts || q.k === 'tiles' ? LT : ''}>${esc(q.answer)}</b></div>`}
      <button class="btn mt-8" id="ex-next">${T('next')} ▶</button>`;
    o.onAnswer && o.onAnswer(ok);
    root.querySelector('#ex-next').onclick = () => {
      if (battle && wrong > maxHurt) return finish(true);
      qi++;
      if (qi >= secs[si].qs.length) {
        const f = battle && foeOf(si);
        si++;
        if (f) { const won = foeHp <= secs[si - 1].qs.length / 2; root.querySelector('.ex-res').innerHTML = won ? `<div class="ex-okmsg big">🏆 ${esc(T('win', { n: f.name }))}</div>` : `<div class="ex-nomsg">${esc(T('roundLost', { n: f.name }))}</div>`; f.say && f.say(won ? 1 : 2); return setTimeout(() => root.isConnected && startSection(), 1500); }
        return startSection();
      }
      ask();
    };
  };

  // the duel: your hit makes the friend shake, theirs makes you shake
  const hit = ok => {
    const side = root.querySelector(ok ? '.ex-side.foe' : '.ex-side.me');
    if (!side) return;
    const bar = side.querySelector('.ex-hp i');
    if (bar) bar.style.width = ok ? `${Math.max(0, 100 * foeHp / secs[si].qs.length)}%` : `${Math.max(0, 100 * (maxHurt + 1 - wrong) / (maxHurt + 1))}%`;
    side.classList.remove('hit'); void side.offsetWidth; side.classList.add('hit');
    const fx = document.createElement('div'); fx.className = 'ex-boom'; fx.textContent = ok ? '💥' : '💢'; side.appendChild(fx); setTimeout(() => fx.remove(), 700);
  };

  const finish = (fainted) => {
    o.stop && o.stop();
    const score = Math.round(100 * right / total), passed = !fainted && right / total >= PASS;
    if (passed && o.mode !== 'placement') giveMedal(o.app, o.level, score);
    root.innerHTML = `<div class="ex fade ${battle ? 'ex-battle' : 'ex-plain'} ex-end">
      <div class="ex-big">${passed ? (battle ? '🏅' : '🎓') : (fainted ? '😵' : '📚')}</div>
      <div class="ex-hd">${passed ? T('passed') : T('failed')}</div>
      ${fainted ? `<p class="ex-p">${T('lose')}</p>` : ''}
      <p class="ex-p">${T('score')}: <b>${score} %</b> (${right}/${total})</p>
      ${passed && o.mode !== 'placement' ? `<p class="ex-p">${battle ? '🏅' : '🎓'} ${esc(T('medal', { l: o.levelLabel }))}</p>` : `<p class="ex-p small">${esc(T('need', { p: Math.round(PASS * 100) }))}</p>`}
      <div class="ex-row">${passed ? '' : `<button class="btn btn-ghost" id="ex-re">${T('retry')}</button>`}<button class="btn" id="ex-end">${T('cont')} ▶</button></div></div>`;
    const re = root.querySelector('#ex-re'); if (re) re.onclick = () => runExam(root, o);
    root.querySelector('#ex-end').onclick = () => o.onDone && o.onDone({ passed, score, right, total });
  };

  if (!total) return o.onDone && o.onDone({ passed: false, score: 0, right: 0, total: 0, empty: true });
  intro();
}

function style() {
  if (document.getElementById('ex-css')) return;
  const s = document.createElement('style'); s.id = 'ex-css';
  s.textContent = `
.ex{max-width:560px;margin:0 auto;padding:16px 14px 90px;display:flex;flex-direction:column;gap:12px}
.ex-battle{background:linear-gradient(180deg,#2b2350,#4a3a7a 40%,#c9a66b);border-radius:18px;color:#fff;min-height:80vh}
.ex-battle .card{color:var(--ink,#1d2433)}
.ex-hd{font-size:22px;font-weight:800;text-align:center}.ex-p{text-align:center;opacity:.9;margin:0}.ex-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.ex-foes{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.ex-foe-mini{display:flex;flex-direction:column;align-items:center;gap:2px;width:84px;text-align:center}
.ex-foe-mini small{font-weight:700}.ex-foe-mini em{font-size:11px;opacity:.8;font-style:normal}
.ex-av{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--c);overflow:hidden;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.25);font-size:26px;flex:none}
.ex-av img{width:100%;height:100%;object-fit:cover}.ex-av.big{width:110px;height:110px;font-size:56px}.ex-foe-mini .ex-av{width:56px;height:56px}
.ex-vsbig{display:flex;flex-direction:column;align-items:center;gap:10px;margin-top:22vh;animation:exIn .5s ease-out}
@keyframes exIn{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
.ex-arena{display:flex;flex-direction:column;gap:8px}.ex-side{position:relative;display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.14);border-radius:14px;padding:8px 10px}
.ex-side.me{justify-content:flex-end;text-align:right}.ex-side>div{flex:1;min-width:0}.ex-side b{display:block;font-size:14px}
.ex-hp{height:9px;border-radius:6px;background:rgba(0,0,0,.25);overflow:hidden;margin-top:4px}.ex-hp i{display:block;height:100%;background:linear-gradient(90deg,#3fd17a,#b7f05b);transition:width .4s}
.ex-side.me .ex-hp i{background:linear-gradient(90deg,#ff8a5b,#ffd25b);margin-left:auto}
.ex-side.hit{animation:exShake .45s}@keyframes exShake{20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
.ex-boom{position:absolute;left:50%;top:-6px;font-size:34px;animation:exBoom .7s ease-out forwards;pointer-events:none}@keyframes exBoom{from{transform:scale(.4);opacity:1}to{transform:translateY(-26px) scale(1.4);opacity:0}}
.ex-sec{font-size:13px;font-weight:700;opacity:.85;text-align:center}
.ex-prog{height:8px;border-radius:6px;background:var(--line,#e3e6ee);overflow:hidden}.ex-prog i{display:block;height:100%;background:var(--accent,#3b6cff)}
.ex-card{padding:16px;display:flex;flex-direction:column;gap:10px}.ex-k{font-weight:800;font-size:13px;opacity:.7}
.ex-word{font-size:36px;font-weight:800;text-align:center}.ex-sub{text-align:center;opacity:.7}.ex-clue{font-size:20px;font-weight:700;text-align:center}
.ex-q{font-weight:700}.ex-text{background:rgba(0,0,0,.03);border-radius:10px;padding:8px 10px;max-height:38vh;overflow:auto;line-height:1.7}.ex-text summary{font-weight:700;cursor:pointer}
.ex-opts{display:grid;gap:8px}.ex-opt{text-align:left;padding:12px 14px;font-size:16px;cursor:pointer}.ex-opt.picked.ok,.ex-build.ok{outline:3px solid #2fb36a}.ex-opt.picked.no,.ex-build.no{outline:3px solid #e2554f}
.ex-build{min-height:52px;border-bottom:2px dashed var(--line,#ccd);display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;font-size:24px;padding:6px;border-radius:8px}
.ex-tiles{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.ex-tile{min-width:44px;padding:10px 12px;font-size:20px;border-radius:12px;border:2px solid var(--line,#ccd);background:#fff;cursor:pointer}
.ex-tile.used{opacity:.25}.ex-hear{align-self:center}
.ex-okmsg{color:#2fb36a;font-weight:800;text-align:center}.ex-nomsg{color:#e2554f;text-align:center}.ex-battle .ex-okmsg{color:#b7f05b}.ex-battle .ex-nomsg{color:#ffd0cc}
.ex-okmsg.big{font-size:22px}.ex-res{display:flex;flex-direction:column;align-items:center}
.ex-end{align-items:center;text-align:center;padding-top:12vh}.ex-big{font-size:84px;line-height:1}
`;
  document.head.appendChild(s);
}
