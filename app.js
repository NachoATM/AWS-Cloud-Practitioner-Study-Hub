(function() {
  'use strict';

  const STORAGE_KEY = 'aws-clf-c02-progress';
  const EXAM_QUESTIONS = 65;
  const EXAM_TIME = 90 * 60;
  const PASS_SCORE = 70;

  let state = {
    page: 'dashboard',
    theme: localStorage.getItem('aws-theme') || 'dark',
    practice: { idx: 0, order: [], answered: {}, score: { ok: 0, bad: 0 } },
    exam: { active: false, idx: 0, order: [], answers: {}, flagged: new Set(), timer: EXAM_TIME, interval: null, finished: false },
    study: { domain: 0, flashcardIdx: 0, flipped: false },
    history: loadProgress()
  };

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { sessions: [], totalAnswered: 0, totalCorrect: 0, questionStats: {} }; }
    catch { return { sessions: [], totalAnswered: 0, totalCorrect: 0, questionStats: {} }; }
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history));
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return [...(ctx || document).querySelectorAll(sel)]; }

  // ── Theme ──
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $('#theme-btn').textContent = state.theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('aws-theme', state.theme);
  }

  // ── Navigation ──
  function navigate(page) {
    state.page = page;
    $$('.page').forEach(p => p.classList.remove('active'));
    $(`#page-${page}`).classList.add('active');
    $$('.nav-btn[data-page]').forEach(b => {
      b.classList.toggle('active', b.dataset.page === page);
    });
    if (page === 'dashboard') renderDashboard();
    if (page === 'study') renderStudy();
  }

  // ── Dashboard ──
  function renderDashboard() {
    const h = state.history;
    const pct = h.totalAnswered > 0 ? Math.round((h.totalCorrect / h.totalAnswered) * 100) : 0;
    const uniqueAnswered = Object.keys(h.questionStats).length;
    const coverage = Math.round((uniqueAnswered / QUESTIONS.length) * 100);

    let weakTopics = '';
    const wrongQs = Object.entries(h.questionStats)
      .filter(([, s]) => s.wrong > s.correct)
      .sort((a, b) => (b[1].wrong - b[1].correct) - (a[1].wrong - a[1].correct))
      .slice(0, 5);
    if (wrongQs.length > 0) {
      weakTopics = wrongQs.map(([id]) => {
        const q = QUESTIONS[parseInt(id)];
        const text = q ? q.question.substring(0, 80) + '...' : `Q${parseInt(id)+1}`;
        return `<div class="study-topic" style="padding:10px 14px;margin-bottom:8px;cursor:pointer" onclick="startPracticeAt(${id})"><small style="color:var(--muted)">#${parseInt(id)+1}</small> ${text}</div>`;
      }).join('');
    }

    const recentExams = h.sessions.filter(s => s.type === 'exam').slice(-5).reverse();
    let examHistory = '';
    if (recentExams.length > 0) {
      examHistory = recentExams.map(s => {
        const passed = s.score >= PASS_SCORE;
        return `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)">
          <span style="color:var(--muted);font-size:14px">${new Date(s.date).toLocaleDateString()}</span>
          <span class="badge ${passed ? 'badge-ok' : 'badge-bad'}">${s.score}%</span>
        </div>`;
      }).join('');
    }

    $('#dashboard-content').innerHTML = `
      <div class="dash-grid fade-in">
        <div class="stat-card">
          <div class="stat-value accent">${h.totalAnswered}</div>
          <div class="stat-label">Preguntas respondidas</div>
        </div>
        <div class="stat-card">
          <div class="stat-value ${pct >= 70 ? 'ok' : 'bad'}">${pct}%</div>
          <div class="stat-label">Tasa de acierto</div>
        </div>
        <div class="stat-card">
          <div class="stat-value ok">${h.totalCorrect}</div>
          <div class="stat-label">Correctas</div>
        </div>
        <div class="stat-card">
          <div class="stat-value bad">${h.totalAnswered - h.totalCorrect}</div>
          <div class="stat-label">Incorrectas</div>
        </div>
      </div>

      <div class="card fade-in">
        <h3>Cobertura del banco de preguntas</h3>
        <div style="display:flex;justify-content:space-between;margin-top:8px">
          <span style="color:var(--muted)">${uniqueAnswered} de ${QUESTIONS.length} preguntas vistas</span>
          <span style="font-weight:700">${coverage}%</span>
        </div>
        <div class="progress-bar-outer">
          <div class="progress-bar-inner" style="width:${coverage}%"></div>
        </div>
      </div>

      <div class="card fade-in" style="margin-top:16px">
        <h3>Acciones rápidas</h3>
        <div class="btn-group" style="margin-top:12px">
          <button class="btn btn-primary" onclick="startPractice()">Practicar</button>
          <button class="btn" onclick="startPracticeWrong()" ${wrongQs.length === 0 ? 'disabled' : ''}>Repasar errores</button>
          <button class="btn" onclick="navigate('exam')">Simular examen</button>
          <button class="btn" onclick="navigate('study')">Estudiar teoría</button>
        </div>
      </div>

      ${wrongQs.length > 0 ? `<div class="card fade-in" style="margin-top:16px">
        <h3>Preguntas más falladas</h3>
        <div style="margin-top:12px">${weakTopics}</div>
      </div>` : ''}

      ${examHistory ? `<div class="card fade-in" style="margin-top:16px">
        <h3>Últimos exámenes</h3>
        <div style="margin-top:8px">${examHistory}</div>
      </div>` : ''}
    `;
  }

  // ── Practice Mode ──
  window.startPractice = function() {
    state.practice = {
      idx: 0,
      order: shuffle(Array.from({ length: QUESTIONS.length }, (_, i) => i)),
      answered: {},
      score: { ok: 0, bad: 0 }
    };
    navigate('practice');
    renderPracticeQuestion();
  };

  window.startPracticeAt = function(qIdx) {
    state.practice = {
      idx: 0,
      order: [parseInt(qIdx), ...shuffle(Array.from({ length: QUESTIONS.length }, (_, i) => i).filter(i => i !== parseInt(qIdx)))],
      answered: {},
      score: { ok: 0, bad: 0 }
    };
    navigate('practice');
    renderPracticeQuestion();
  };

  window.startPracticeWrong = function() {
    const wrongIds = Object.entries(state.history.questionStats)
      .filter(([, s]) => s.wrong > 0)
      .map(([id]) => parseInt(id));
    if (wrongIds.length === 0) return;
    state.practice = {
      idx: 0,
      order: shuffle(wrongIds),
      answered: {},
      score: { ok: 0, bad: 0 }
    };
    navigate('practice');
    renderPracticeQuestion();
  };

  function renderPracticeQuestion() {
    const p = state.practice;
    if (p.order.length === 0) { navigate('dashboard'); return; }
    const realIdx = p.order[p.idx];
    const q = QUESTIONS[realIdx];
    const letters = 'ABCDEFGH';
    const answered = p.answered[realIdx];

    const optionsHtml = q.options.map((opt, i) => {
      const inputType = q.multi ? 'checkbox' : 'radio';
      let cls = 'q-opt';
      if (answered) {
        cls += ' locked';
        if (q.correct.includes(i)) cls += ' correct';
        else if (answered.selected.includes(i)) cls += ' wrong';
      }
      const checked = answered && answered.selected.includes(i) ? 'checked' : '';
      const disabled = answered ? 'disabled' : '';
      return `<label class="${cls}">
        <input type="${inputType}" name="practice-q" value="${i}" data-oi="${i}" ${checked} ${disabled} onchange="onPracticeSelect(${realIdx}, this)">
        <span data-letter="${letters[i]}.">${opt}</span>
      </label>`;
    }).join('');

    let feedbackHtml = '';
    if (answered) {
      if (answered.correct) {
        feedbackHtml = `<div class="q-feedback ok">Correcto</div>`;
      } else {
        const correctLetters = q.correct.map(i => letters[i]).join(', ');
        feedbackHtml = `<div class="q-feedback bad">Incorrecto. ${q.required > 1 ? 'Correctas' : 'Correcta'}: ${correctLetters}</div>`;
      }
    }

    $('#practice-area').innerHTML = `
      <div class="card fade-in">
        <div class="q-header">
          <span class="q-counter">${p.idx + 1} / ${p.order.length}</span>
          <div>
            <span class="badge badge-ok">${p.score.ok}</span>
            <span class="badge badge-bad">${p.score.bad}</span>
          </div>
        </div>
        ${q.required > 1 ? `<div class="q-hint">Selecciona ${q.required} opciones</div>` : ''}
        <p class="q-text">${q.question}</p>
        <div class="q-options">${optionsHtml}</div>
        ${feedbackHtml}
        <div class="q-nav">
          <button class="btn" onclick="practicePrev()" ${p.idx === 0 ? 'disabled' : ''}>Anterior</button>
          <div class="btn-group">
            <button class="btn" onclick="practiceRandom()">Aleatoria</button>
            <button class="btn btn-primary" onclick="practiceNext()" ${p.idx === p.order.length - 1 ? 'disabled' : ''}>Siguiente</button>
          </div>
        </div>
      </div>
    `;
  }

  window.onPracticeSelect = function(realIdx, el) {
    const q = QUESTIONS[realIdx];
    const p = state.practice;
    if (p.answered[realIdx]) return;

    const card = el.closest('.card');
    const inputs = $$('input[name="practice-q"]', card);
    const selected = inputs.filter(inp => inp.checked).map(inp => parseInt(inp.value));

    if (q.required > 1 && selected.length > q.required) {
      el.checked = false;
      return;
    }
    if (q.required > 1 && selected.length < q.required) return;

    const isCorrect = sameSet(selected, q.correct);
    p.answered[realIdx] = { selected, correct: isCorrect };

    if (isCorrect) p.score.ok++;
    else p.score.bad++;

    // Update history
    state.history.totalAnswered++;
    if (isCorrect) state.history.totalCorrect++;
    if (!state.history.questionStats[realIdx]) state.history.questionStats[realIdx] = { correct: 0, wrong: 0 };
    if (isCorrect) state.history.questionStats[realIdx].correct++;
    else state.history.questionStats[realIdx].wrong++;
    saveProgress();

    renderPracticeQuestion();
  };

  window.practiceNext = () => { state.practice.idx = Math.min(state.practice.idx + 1, state.practice.order.length - 1); renderPracticeQuestion(); };
  window.practicePrev = () => { state.practice.idx = Math.max(state.practice.idx - 1, 0); renderPracticeQuestion(); };
  window.practiceRandom = () => { state.practice.idx = Math.floor(Math.random() * state.practice.order.length); renderPracticeQuestion(); };

  // ── Exam Mode ──
  window.startExam = function() {
    const order = shuffle(Array.from({ length: QUESTIONS.length }, (_, i) => i)).slice(0, EXAM_QUESTIONS);
    state.exam = {
      active: true, idx: 0, order, answers: {},
      flagged: new Set(), timer: EXAM_TIME, interval: null, finished: false
    };
    state.exam.interval = setInterval(examTick, 1000);
    navigate('exam');
    renderExam();
  };

  function examTick() {
    if (!state.exam.active) return;
    state.exam.timer--;
    if (state.exam.timer <= 0) {
      finishExam();
      return;
    }
    const timerEl = $('#exam-timer');
    if (timerEl) {
      const m = Math.floor(state.exam.timer / 60);
      const s = state.exam.timer % 60;
      timerEl.textContent = `${m}:${s.toString().padStart(2, '0')}`;
      timerEl.className = 'q-timer' + (state.exam.timer < 300 ? ' danger' : state.exam.timer < 600 ? ' warning' : '');
    }
  }

  function renderExam() {
    const e = state.exam;
    if (e.finished) { renderExamResults(); return; }

    const realIdx = e.order[e.idx];
    const q = QUESTIONS[realIdx];
    const letters = 'ABCDEFGH';
    const saved = e.answers[realIdx] || [];
    const m = Math.floor(e.timer / 60);
    const s = e.timer % 60;

    const optionsHtml = q.options.map((opt, i) => {
      const inputType = q.multi ? 'checkbox' : 'radio';
      const checked = saved.includes(i) ? 'checked' : '';
      return `<label class="q-opt">
        <input type="${inputType}" name="exam-q" value="${i}" ${checked} onchange="onExamSelect(${realIdx})">
        <span data-letter="${letters[i]}.">${opt}</span>
      </label>`;
    }).join('');

    const gridHtml = e.order.map((rIdx, i) => {
      let cls = 'q-grid-item';
      if (i === e.idx) cls += ' current';
      if (e.answers[rIdx] && e.answers[rIdx].length > 0) cls += ' answered';
      if (e.flagged.has(rIdx)) cls += ' flagged';
      return `<div class="${cls}" onclick="examGoTo(${i})">${i + 1}</div>`;
    }).join('');

    const answeredCount = Object.values(e.answers).filter(a => a.length > 0).length;

    $('#exam-area').innerHTML = `
      <div class="card fade-in">
        <div class="q-header">
          <span class="q-counter">Pregunta ${e.idx + 1} / ${EXAM_QUESTIONS}</span>
          <div style="display:flex;gap:12px;align-items:center">
            <span class="badge badge-muted">${answeredCount}/${EXAM_QUESTIONS} respondidas</span>
            <span class="q-timer" id="exam-timer">${m}:${s.toString().padStart(2, '0')}</span>
          </div>
        </div>
        ${q.required > 1 ? `<div class="q-hint">Selecciona ${q.required} opciones</div>` : ''}
        <p class="q-text">${q.question}</p>
        <div class="q-options">${optionsHtml}</div>
        <div class="q-nav" style="margin-top:16px">
          <button class="btn" onclick="examPrev()" ${e.idx === 0 ? 'disabled' : ''}>Anterior</button>
          <div class="btn-group">
            <button class="btn ${e.flagged.has(realIdx) ? 'btn-danger' : ''}" onclick="examFlag(${realIdx})">${e.flagged.has(realIdx) ? 'Quitar marca' : 'Marcar'}</button>
            ${e.idx < EXAM_QUESTIONS - 1
              ? `<button class="btn btn-primary" onclick="examNext()">Siguiente</button>`
              : `<button class="btn btn-ok" onclick="finishExam()">Finalizar examen</button>`
            }
          </div>
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong>Navegación</strong>
          <button class="btn btn-sm btn-ok" onclick="finishExam()">Finalizar</button>
        </div>
        <div class="q-grid">${gridHtml}</div>
        <div style="display:flex;gap:12px;margin-top:8px;font-size:12px;color:var(--muted)">
          <span>◻ Sin responder</span><span style="color:var(--text)">◼ Respondida</span><span style="color:var(--warn)">⚑ Marcada</span>
        </div>
      </div>
    `;
  }

  window.onExamSelect = function(realIdx) {
    const q = QUESTIONS[realIdx];
    const inputs = $$('input[name="exam-q"]');
    const selected = inputs.filter(inp => inp.checked).map(inp => parseInt(inp.value));
    if (q.required > 1 && selected.length > q.required) {
      const last = inputs.find(inp => inp.checked && parseInt(inp.value) === selected[selected.length - 1]);
      if (last) last.checked = false;
      state.exam.answers[realIdx] = selected.slice(0, q.required);
    } else {
      state.exam.answers[realIdx] = selected;
    }
  };

  window.examNext = () => { state.exam.idx = Math.min(state.exam.idx + 1, EXAM_QUESTIONS - 1); renderExam(); };
  window.examPrev = () => { state.exam.idx = Math.max(state.exam.idx - 1, 0); renderExam(); };
  window.examGoTo = (i) => { state.exam.idx = i; renderExam(); };
  window.examFlag = (realIdx) => {
    if (state.exam.flagged.has(realIdx)) state.exam.flagged.delete(realIdx);
    else state.exam.flagged.add(realIdx);
    renderExam();
  };

  window.finishExam = function() {
    if (state.exam.finished) return;
    const unanswered = state.exam.order.filter(rIdx => !state.exam.answers[rIdx] || state.exam.answers[rIdx].length === 0).length;
    if (unanswered > 0 && !confirm(`Tienes ${unanswered} preguntas sin responder. ¿Finalizar igualmente?`)) return;

    clearInterval(state.exam.interval);
    state.exam.active = false;
    state.exam.finished = true;

    let correct = 0;
    state.exam.order.forEach(rIdx => {
      const q = QUESTIONS[rIdx];
      const ans = state.exam.answers[rIdx] || [];
      const isCorrect = sameSet(ans, q.correct);
      if (isCorrect) correct++;

      state.history.totalAnswered++;
      if (isCorrect) state.history.totalCorrect++;
      if (!state.history.questionStats[rIdx]) state.history.questionStats[rIdx] = { correct: 0, wrong: 0 };
      if (isCorrect) state.history.questionStats[rIdx].correct++;
      else state.history.questionStats[rIdx].wrong++;
    });

    const score = Math.round((correct / EXAM_QUESTIONS) * 100);
    state.history.sessions.push({
      type: 'exam', date: new Date().toISOString(),
      score, correct, total: EXAM_QUESTIONS,
      time: EXAM_TIME - state.exam.timer
    });
    saveProgress();

    renderExamResults();
  };

  function renderExamResults() {
    const e = state.exam;
    let correct = 0;
    const details = e.order.map((rIdx, i) => {
      const q = QUESTIONS[rIdx];
      const ans = e.answers[rIdx] || [];
      const isCorrect = sameSet(ans, q.correct);
      if (isCorrect) correct++;
      const letters = 'ABCDEFGH';
      return { idx: i, rIdx, q, ans, isCorrect, letters };
    });

    const score = Math.round((correct / EXAM_QUESTIONS) * 100);
    const passed = score >= PASS_SCORE;
    const elapsed = EXAM_TIME - e.timer;
    const mins = Math.floor(elapsed / 60);

    const reviewHtml = details.map(d => {
      const yourAns = d.ans.map(i => d.letters[i]).join(', ') || 'Sin respuesta';
      const correctAns = d.q.correct.map(i => d.letters[i]).join(', ');
      if (d.isCorrect) return '';
      return `<div class="study-topic" style="border-left-color:var(--bad);margin-bottom:12px">
        <p style="font-size:15px;margin-bottom:8px"><strong>#${d.idx + 1}</strong> ${d.q.question}</p>
        <p style="font-size:14px;color:var(--bad)">Tu respuesta: ${yourAns}</p>
        <p style="font-size:14px;color:var(--ok)">Correcta: ${correctAns}</p>
      </div>`;
    }).filter(Boolean).join('');

    $('#exam-area').innerHTML = `
      <div class="card fade-in">
        <div class="results-hero">
          <div class="results-score">${score}%</div>
          <div class="results-pass ${passed ? 'pass' : 'fail'}">${passed ? 'APROBADO' : 'NO APROBADO'}</div>
          <div class="results-detail">Necesitas 70% para aprobar el CLF-C02</div>
          <div class="results-bars">
            <div class="result-bar"><div class="result-bar-value" style="color:var(--ok)">${correct}</div><div class="result-bar-label">Correctas</div></div>
            <div class="result-bar"><div class="result-bar-value" style="color:var(--bad)">${EXAM_QUESTIONS - correct}</div><div class="result-bar-label">Incorrectas</div></div>
            <div class="result-bar"><div class="result-bar-value" style="color:var(--muted)">${mins} min</div><div class="result-bar-label">Tiempo usado</div></div>
          </div>
        </div>
        <div class="btn-group" style="justify-content:center;margin-top:20px">
          <button class="btn btn-primary" onclick="startExam()">Nuevo examen</button>
          <button class="btn" onclick="navigate('dashboard')">Ir al dashboard</button>
        </div>
      </div>
      ${reviewHtml ? `<div class="card fade-in" style="margin-top:16px">
        <h3>Preguntas incorrectas</h3>
        <div style="margin-top:16px">${reviewHtml}</div>
      </div>` : ''}
    `;
  }

  // ── Exam config page (shown before starting) ──
  function renderExamConfig() {
    $('#exam-area').innerHTML = `
      <div class="exam-config fade-in">
        <div class="card">
          <h2 style="text-align:center;margin-bottom:8px">Simulacro de Examen</h2>
          <p style="text-align:center;color:var(--muted);margin-bottom:24px">Simula el examen real AWS CLF-C02</p>
          <div class="config-row">
            <div class="config-label">Preguntas<small>${EXAM_QUESTIONS} preguntas aleatorias</small></div>
            <span class="badge badge-muted">${EXAM_QUESTIONS}</span>
          </div>
          <div class="config-row">
            <div class="config-label">Tiempo<small>Como en el examen real</small></div>
            <span class="badge badge-muted">90 min</span>
          </div>
          <div class="config-row">
            <div class="config-label">Aprobado<small>Puntuación mínima</small></div>
            <span class="badge badge-muted">70%</span>
          </div>
          <div class="config-row" style="border-bottom:none">
            <div class="config-label">Navegación<small>Puedes ir adelante y atrás, marcar preguntas</small></div>
          </div>
          <div style="text-align:center;margin-top:20px">
            <button class="btn btn-primary" style="font-size:18px;padding:14px 40px" onclick="startExam()">Comenzar examen</button>
          </div>
        </div>
      </div>
    `;
  }

  // ── Study Mode ──
  function renderStudy() {
    const d = state.study.domain;
    const domain = THEORY[d];

    const navHtml = THEORY.map((t, i) =>
      `<button class="study-btn ${i === d ? 'active' : ''}" onclick="setStudyDomain(${i})">${t.title.replace('Domain ', 'D').split(':')[0]}: ${t.title.split(': ')[1] || ''}</button>`
    ).join('');

    const sectionsHtml = domain.sections.map(s =>
      `<div class="study-topic">
        <h3>${s.title}</h3>
        ${s.content}
        ${s.examTip ? `<div class="exam-tip"><strong>Exam Tip:</strong> ${s.examTip}</div>` : ''}
      </div>`
    ).join('');

    const fc = domain.flashcards[state.study.flashcardIdx];
    const flashcardHtml = fc ? `
      <div class="card" style="margin-top:16px">
        <h3>Flashcards — ${domain.title.split(': ')[1] || domain.title}</h3>
        <div class="flashcard-container">
          <div class="flashcard ${state.study.flipped ? 'flipped' : ''}" onclick="flipFlashcard()">
            <div class="flashcard-face flashcard-front">
              <div>${fc.q}</div>
              <div class="flashcard-hint">Click para ver la respuesta</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="white-space:pre-line">${fc.a}</div>
            </div>
          </div>
        </div>
        <div class="btn-group" style="justify-content:center;margin-top:12px">
          <button class="btn btn-sm" onclick="prevFlashcard()" ${state.study.flashcardIdx === 0 ? 'disabled' : ''}>Anterior</button>
          <span class="badge badge-muted">${state.study.flashcardIdx + 1} / ${domain.flashcards.length}</span>
          <button class="btn btn-sm" onclick="nextFlashcard()" ${state.study.flashcardIdx >= domain.flashcards.length - 1 ? 'disabled' : ''}>Siguiente</button>
        </div>
      </div>
    ` : '';

    $('#study-area').innerHTML = `
      <div class="fade-in">
        <div class="study-nav">${navHtml}</div>
        <div class="card" style="margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <h3>${domain.title}</h3>
            <span class="badge badge-muted">Peso: ${domain.weight}</span>
          </div>
        </div>
        ${sectionsHtml}
        ${flashcardHtml}
      </div>
    `;
  }

  window.setStudyDomain = function(i) {
    state.study.domain = i;
    state.study.flashcardIdx = 0;
    state.study.flipped = false;
    renderStudy();
  };

  window.flipFlashcard = function() {
    state.study.flipped = !state.study.flipped;
    const el = document.querySelector('.flashcard');
    if (el) el.classList.toggle('flipped', state.study.flipped);
  };

  window.nextFlashcard = function() {
    const domain = THEORY[state.study.domain];
    if (state.study.flashcardIdx < domain.flashcards.length - 1) {
      state.study.flashcardIdx++;
      state.study.flipped = false;
      renderStudy();
    }
  };

  window.prevFlashcard = function() {
    if (state.study.flashcardIdx > 0) {
      state.study.flashcardIdx--;
      state.study.flipped = false;
      renderStudy();
    }
  };

  // ── Quick Reference ──
  function renderReference() {
    const rows = QUICK_REFERENCE.map(r =>
      `<tr><td style="padding:8px 12px;color:var(--muted);border-bottom:1px solid var(--border)">${r.keyword}</td>
       <td style="padding:8px 12px;font-weight:600;border-bottom:1px solid var(--border);color:var(--accent)">${r.service}</td></tr>`
    ).join('');
    $('#reference-area').innerHTML = `
      <div class="card fade-in">
        <h3>Referencia rápida: Keyword → Servicio</h3>
        <p style="color:var(--muted);margin:8px 0 16px;font-size:14px">Si ves esta palabra clave en una pregunta, piensa en este servicio.</p>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse">
            <thead><tr>
              <th style="text-align:left;padding:8px 12px;border-bottom:2px solid var(--border);color:var(--muted);font-size:13px">PALABRA CLAVE</th>
              <th style="text-align:left;padding:8px 12px;border-bottom:2px solid var(--border);color:var(--muted);font-size:13px">SERVICIO AWS</th>
            </tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ── Settings ──
  function renderSettings() {
    const h = state.history;
    $('#settings-area').innerHTML = `
      <div class="card fade-in">
        <h3>Estadísticas</h3>
        <div class="config-row">
          <div class="config-label">Total de preguntas respondidas</div>
          <span>${h.totalAnswered}</span>
        </div>
        <div class="config-row">
          <div class="config-label">Total correctas</div>
          <span style="color:var(--ok)">${h.totalCorrect}</span>
        </div>
        <div class="config-row">
          <div class="config-label">Preguntas únicas vistas</div>
          <span>${Object.keys(h.questionStats).length} / ${QUESTIONS.length}</span>
        </div>
        <div class="config-row">
          <div class="config-label">Exámenes completados</div>
          <span>${h.sessions.filter(s => s.type === 'exam').length}</span>
        </div>
      </div>
      <div class="card fade-in" style="margin-top:16px">
        <h3>Datos</h3>
        <p style="color:var(--muted);font-size:14px;margin:8px 0">Tu progreso se guarda en el navegador (localStorage).</p>
        <div class="btn-group" style="margin-top:12px">
          <button class="btn btn-danger" onclick="resetProgress()">Borrar todo el progreso</button>
        </div>
      </div>
    `;
  }

  window.resetProgress = function() {
    if (!confirm('¿Seguro que quieres borrar todo tu progreso? Esta acción no se puede deshacer.')) return;
    state.history = { sessions: [], totalAnswered: 0, totalCorrect: 0, questionStats: {} };
    saveProgress();
    navigate('dashboard');
  };

  // ── Helpers ──
  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    const sa = [...a].sort();
    const sb = [...b].sort();
    return sa.every((v, i) => v === sb[i]);
  }

  // ── Init ──
  window.navigate = navigate;

  document.addEventListener('DOMContentLoaded', function() {
    applyTheme();

    $('#theme-btn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
    });

    $$('.nav-btn[data-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        if (page === 'exam' && !state.exam.active) {
          navigate('exam');
          renderExamConfig();
        } else if (page === 'practice' && state.practice.order.length === 0) {
          startPractice();
        } else if (page === 'reference') {
          navigate('reference');
          renderReference();
        } else if (page === 'settings') {
          navigate('settings');
          renderSettings();
        } else {
          navigate(page);
          if (page === 'practice') renderPracticeQuestion();
          if (page === 'exam' && state.exam.active) renderExam();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (state.page === 'practice') {
        if (e.key === 'ArrowRight') practiceNext();
        if (e.key === 'ArrowLeft') practicePrev();
      }
      if (state.page === 'exam' && state.exam.active) {
        if (e.key === 'ArrowRight') examNext();
        if (e.key === 'ArrowLeft') examPrev();
      }
    });

    navigate('dashboard');
  });
})();
