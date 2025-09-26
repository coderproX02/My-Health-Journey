/*
  English Learner - SPA without frameworks
  Features: Home, Flashcards (Leitner), Quiz, Listen, Speak, Reading, Settings
  Storage: localStorage
*/

const App = (() => {
  const STORAGE_KEYS = {
    progress: "englishLearner.progress.v1",
    theme: "englishLearner.theme",
  };

  const DEFAULT_PROGRESS = {
    xp: 0,
    dailyGoal: 50,
    streak: 0,
    lastActiveDate: null,
    // wordId -> { box: 1..5, nextReview: epochMs }
    leitner: {},
  };

  const LEITNER_INTERVALS_DAYS = [0, 1, 2, 4, 7, 15]; // index by box, 0 unused

  const state = {
    words: [],
    passages: [],
  };

  function getTodayKey() {
    const now = new Date();
    return now.toISOString().slice(0, 10);
  }

  function readProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.progress);
      if (!raw) return { ...DEFAULT_PROGRESS };
      const data = JSON.parse(raw);
      return { ...DEFAULT_PROGRESS, ...data, leitner: { ...DEFAULT_PROGRESS.leitner, ...(data.leitner || {}) } };
    } catch (_) {
      return { ...DEFAULT_PROGRESS };
    }
  }

  function writeProgress(progress) {
    localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress));
    updateHeaderStats(progress);
  }

  function ensureProgress() {
    const progress = readProgress();
    const today = getTodayKey();
    if (!progress.lastActiveDate) {
      progress.lastActiveDate = today;
      progress.streak = 1;
      writeProgress(progress);
      return progress;
    }
    if (progress.lastActiveDate !== today) {
      const last = new Date(progress.lastActiveDate);
      const diffDays = Math.round((new Date(today) - new Date(last.toISOString().slice(0,10))) / 86400000);
      if (diffDays === 1) progress.streak += 1; else if (diffDays > 1) progress.streak = 1;
      progress.lastActiveDate = today;
      writeProgress(progress);
    }
    return progress;
  }

  function addXP(amount) {
    const p = ensureProgress();
    p.xp += amount;
    writeProgress(p);
  }

  function setTheme(theme) {
    const html = document.documentElement;
    html.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }

  function applySavedTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved) setTheme(saved);
  }

  async function loadData() {
    const [words, passages] = await Promise.all([
      fetchJson("./data/words.json", getEmbeddedWords()),
      fetchJson("./data/passages.json", getEmbeddedPassages()),
    ]);
    state.words = words;
    state.passages = passages;
  }

  async function fetchJson(url, fallback) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } catch (_) {
      return fallback;
    }
  }

  function $(selector, root = document) { return root.querySelector(selector); }

  function updateHeaderStats(progress = readProgress()) {
    const xpEl = $("#xpStat");
    const streakEl = $("#streakStat");
    if (xpEl) xpEl.textContent = `XP: ${progress.xp}`;
    if (streakEl) streakEl.textContent = `Streak: ${progress.streak}`;
    // nav active link
    const current = getRoute();
    document.querySelectorAll(".nav-link").forEach(a => {
      if (!a.hash) return;
      const r = a.hash;
      a.classList.toggle("active", r === current);
    });
  }

  function getRoute() {
    const hash = location.hash || "#/";
    const valid = ["#/", "#/flashcards", "#/quiz", "#/listen", "#/speak", "#/reading", "#/settings"];
    return valid.includes(hash) ? hash : "#/";
  }

  function navigate(hash) {
    if (location.hash === hash) handleRoute(); else location.hash = hash;
  }

  function handleRoute() {
    const app = $("#app");
    const route = getRoute();
    updateHeaderStats();
    const routes = {
      "#/": renderHome,
      "#/flashcards": renderFlashcards,
      "#/quiz": renderQuiz,
      "#/listen": renderListen,
      "#/speak": renderSpeak,
      "#/reading": renderReading,
      "#/settings": renderSettings,
    };
    const renderer = routes[route] || renderHome;
    app.innerHTML = "";
    renderer(app);
    app.focus();
  }

  function renderHome(root) {
    const p = readProgress();
    const dailyProgress = Math.min(100, Math.round((p.xp % p.dailyGoal) / p.dailyGoal * 100));
    root.innerHTML = `
      <section class="section">
        <h2>Welcome back</h2>
        <p class="muted">Keep your streak alive and hit your daily goal.</p>
        <div class="row spaced">
          <div class="col">
            <div class="pill">Daily goal: ${p.dailyGoal} XP</div>
            <div class="pill">Progress: ${dailyProgress}%</div>
            <div class="controls spaced">
              <button class="btn" data-nav="#/flashcards">Continue flashcards</button>
              <button class="btn secondary" data-nav="#/quiz">Quick quiz</button>
            </div>
          </div>
        </div>
      </section>

      <section class="section spaced">
        <h3>Modules</h3>
        <div class="row spaced">
          <div class="col"><div class="list">
            <li><a class="btn secondary" data-nav="#/flashcards">Flashcards (SRS)</a></li>
            <li><a class="btn secondary" data-nav="#/quiz">Quiz</a></li>
            <li><a class="btn secondary" data-nav="#/listen">Listen</a></li>
            <li><a class="btn secondary" data-nav="#/speak">Speak</a></li>
            <li><a class="btn secondary" data-nav="#/reading">Reading</a></li>
            <li><a class="btn secondary" data-nav="#/settings">Settings</a></li>
          </div></div>
        </div>
      </section>
    `;
    root.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => navigate(btn.getAttribute('data-nav'))));
  }

  function getWordById(id) { return state.words.find(w => w.id === id); }
  function getNewWords() {
    const prog = readProgress();
    return state.words.filter(w => !prog.leitner[w.id]);
  }
  function getDueWordIds(now = Date.now()) {
    const prog = readProgress();
    return Object.entries(prog.leitner)
      .filter(([_, v]) => (v.nextReview || 0) <= now)
      .map(([id]) => id);
  }
  function scheduleWord(wordId, wasCorrect) {
    const prog = readProgress();
    const current = prog.leitner[wordId] || { box: 1, nextReview: 0 };
    let nextBox = wasCorrect ? Math.min(5, (current.box || 1) + 1) : 1;
    const days = LEITNER_INTERVALS_DAYS[nextBox];
    const next = Date.now() + days * 86400000;
    prog.leitner[wordId] = { box: nextBox, nextReview: next };
    writeProgress(prog);
  }

  function renderFlashcards(root) {
    const dueIds = getDueWordIds();
    let queue = [...dueIds];
    if (queue.length === 0) {
      const newcomers = getNewWords().slice(0, 10);
      queue = newcomers.map(w => w.id);
      const prog = readProgress();
      newcomers.forEach(w => { if (!prog.leitner[w.id]) prog.leitner[w.id] = { box: 1, nextReview: 0 }; });
      writeProgress(prog);
    }
    if (queue.length === 0) {
      root.innerHTML = `
        <section class="section">
          <h2>Flashcards</h2>
          <p class="muted">No cards due and no new words. Try the Quiz or Reading modules.</p>
          <div class="controls"><button class="btn" data-nav="#/quiz">Go to Quiz</button></div>
        </section>
      `;
      root.querySelector('[data-nav]')?.addEventListener('click', (e) => navigate(e.currentTarget.getAttribute('data-nav')));
      return;
    }

    let currentIndex = 0;
    let isFlipped = false;
    const progressEl = document.createElement('div');
    progressEl.className = 'muted spaced';

    function renderCard() {
      const currentId = queue[currentIndex];
      const word = getWordById(currentId);
      if (!word) return;
      root.innerHTML = `
        <section class="section">
          <h2>Flashcards</h2>
          <div class="pill">${currentIndex + 1} / ${queue.length}</div>
          <div class="card spaced">
            <div class="card-inner ${isFlipped ? 'flipped' : ''}">
              <div class="card-face card-front">${escapeHtml(word.word)}</div>
              <div class="card-face card-back">
                <div>
                  <div><strong>Meaning:</strong> ${escapeHtml(word.meaning)}</div>
                  ${word.example ? `<div class="spaced"><strong>Example:</strong> ${escapeHtml(word.example)}</div>` : ''}
                </div>
              </div>
            </div>
          </div>
          <div class="controls">
            <button class="btn secondary" id="show">${isFlipped ? 'Hide' : 'Show'} answer</button>
            <button class="btn danger" id="wrong" disabled>I was wrong</button>
            <button class="btn success" id="right" disabled>I was right</button>
          </div>
        </section>
      `;
      const inner = $(".card-inner", root);
      const btnShow = $("#show", root);
      const btnWrong = $("#wrong", root);
      const btnRight = $("#right", root);
      btnShow.addEventListener('click', () => {
        isFlipped = !isFlipped;
        inner.classList.toggle('flipped', isFlipped);
        btnShow.textContent = isFlipped ? 'Hide answer' : 'Show answer';
        btnWrong.disabled = !isFlipped;
        btnRight.disabled = !isFlipped;
      });
      btnWrong.addEventListener('click', () => grade(false));
      btnRight.addEventListener('click', () => grade(true));
    }

    function grade(correct) {
      const currentId = queue[currentIndex];
      scheduleWord(currentId, correct);
      if (correct) addXP(5);
      isFlipped = false;
      currentIndex += 1;
      if (currentIndex >= queue.length) {
        root.innerHTML = `
          <section class="section">
            <h2>Great work!</h2>
            <p class="muted">You've completed today's cards.</p>
            <div class="controls">
              <button class="btn" data-nav="#/quiz">Take a Quiz</button>
              <button class="btn secondary" data-nav="#/">Home</button>
            </div>
          </section>
        `;
        root.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => navigate(b.getAttribute('data-nav'))));
        return;
      }
      renderCard();
    }

    renderCard();
  }

  function renderQuiz(root) {
    const questions = buildQuizQuestions(10);
    let index = 0;
    let correctCount = 0;

    function renderCurrent() {
      const q = questions[index];
      root.innerHTML = `
        <section class="section">
          <h2>Quiz</h2>
          <div class="pill">${index + 1} / ${questions.length}</div>
          <div class="spaced">
            <div><strong>Prompt:</strong> ${escapeHtml(q.prompt)}</div>
          </div>
          <div id="answers" class="spaced"></div>
        </section>
      `;
      const answers = $("#answers", root);
      if (q.type === 'mcq') {
        q.choices.forEach((choice, i) => {
          const btn = document.createElement('button');
          btn.className = 'btn secondary';
          btn.textContent = choice;
          btn.addEventListener('click', () => onAnswer(choice));
          answers.appendChild(btn);
        });
      } else {
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'Type your answer';
        const submit = document.createElement('button');
        submit.className = 'btn spaced';
        submit.textContent = 'Submit';
        submit.addEventListener('click', () => onAnswer(input.value));
        answers.appendChild(input);
        answers.appendChild(submit);
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit.click(); });
        input.focus();
      }
    }

    function onAnswer(value) {
      const q = questions[index];
      const correct = isAnswerCorrect(value, q.answer);
      if (correct) { correctCount += 1; addXP(3); }
      index += 1;
      if (index >= questions.length) return finish();
      renderCurrent();
    }

    function finish() {
      const percent = Math.round((correctCount / questions.length) * 100);
      root.innerHTML = `
        <section class="section">
          <h2>Quiz complete</h2>
          <p class="muted">Score: ${correctCount} / ${questions.length} (${percent}%).</p>
          <div class="controls">
            <button class="btn" data-nav="#/quiz">Retry</button>
            <button class="btn secondary" data-nav="#/">Home</button>
          </div>
        </section>
      `;
      root.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => navigate(b.getAttribute('data-nav'))));
    }

    renderCurrent();
  }

  function buildQuizQuestions(count) {
    const words = [...state.words];
    shuffle(words);
    const selected = words.slice(0, Math.min(count, words.length));
    return selected.map((w, idx) => {
      const type = Math.random() < 0.7 ? 'mcq' : 'type';
      if (type === 'mcq') {
        const distractors = pickDistractors(w.meaning, words.map(x => x.meaning), 3);
        const choices = shuffle([w.meaning, ...distractors]);
        return { type, prompt: `What is the meaning of “${w.word}”?`, choices, answer: w.meaning };
      }
      return { type, prompt: `Type the word that means: “${w.meaning}”`, answer: w.word };
    });
  }

  function pickDistractors(correct, pool, num) {
    const set = new Set();
    pool.forEach(x => { if (x !== correct) set.add(x); });
    const arr = Array.from(set);
    shuffle(arr);
    return arr.slice(0, num);
  }

  function renderListen(root) {
    const words = [...state.words];
    shuffle(words);
    const items = words.slice(0, 8);
    let index = 0;

    function speak(text) {
      if (!('speechSynthesis' in window)) return alert('Speech synthesis not supported in this browser.');
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      speechSynthesis.cancel();
      speechSynthesis.speak(utter);
    }

    function renderCurrent() {
      const w = items[index];
      root.innerHTML = `
        <section class="section">
          <h2>Listening practice</h2>
          <p class="muted">Listen and type what you hear.</p>
          <div class="controls">
            <button class="btn" id="play">Play</button>
          </div>
          <div class="spaced">
            <input type="text" id="answer" placeholder="Type the word" />
            <div class="controls spaced">
              <button class="btn" id="submit">Submit</button>
            </div>
          </div>
          <div class="pill">${index + 1} / ${items.length}</div>
        </section>
      `;
      $("#play", root).addEventListener('click', () => speak(w.word));
      const input = $("#answer", root);
      const submit = $("#submit", root);
      submit.addEventListener('click', () => {
        const ok = isAnswerCorrect(input.value, w.word);
        if (ok) addXP(3);
        next();
      });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') $("#submit", root).click(); });
      input.focus();
      speak(w.word);
    }

    function next() {
      index += 1;
      if (index >= items.length) return finish();
      renderCurrent();
    }

    function finish() {
      root.innerHTML = `
        <section class="section">
          <h2>Listening complete</h2>
          <div class="controls">
            <button class="btn" data-nav="#/listen">Practice again</button>
            <button class="btn secondary" data-nav="#/">Home</button>
          </div>
        </section>
      `;
      root.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => navigate(b.getAttribute('data-nav'))));
    }

    renderCurrent();
  }

  function renderSpeak(root) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const supported = !!SR;
    const words = [...state.words];
    shuffle(words);
    const items = words.slice(0, 8);
    let index = 0;

    let recognition = null;
    if (supported) {
      recognition = new SR();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
    }

    function renderCurrent() {
      const w = items[index];
      root.innerHTML = `
        <section class="section">
          <h2>Speaking practice</h2>
          <p class="muted">Say the word shown. ${supported ? '' : '(Speech recognition not supported; type your answer.)'}</p>
          <div class="spaced"><div class="pill">Target:</div><h3>${escapeHtml(w.word)}</h3></div>
          <div class="controls spaced">
            ${supported ? '<button class="btn" id="start">Start speaking</button>' : ''}
          </div>
          <div class="spaced">
            <input type="text" id="typed" placeholder="Or type what you said" />
            <div class="controls spaced">
              <button class="btn" id="submit">Submit</button>
            </div>
          </div>
          <div class="pill">${index + 1} / ${items.length}</div>
        </section>
      `;
      if (supported) {
        $("#start", root).addEventListener('click', () => {
          recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            if (isAnswerCorrect(transcript, w.word)) addXP(4);
            next();
          };
          recognition.onerror = () => { /* ignore */ };
          recognition.onend = () => { /* ignore */ };
          try { recognition.start(); } catch (_) { /* ignore repeated start */ }
        });
      }
      const typed = $("#typed", root);
      const submit = $("#submit", root);
      submit.addEventListener('click', () => {
        if (isAnswerCorrect(typed.value, w.word)) addXP(2);
        next();
      });
      typed.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit.click(); });
      typed.focus();
    }

    function next() {
      index += 1;
      if (index >= items.length) return finish();
      renderCurrent();
    }

    function finish() {
      root.innerHTML = `
        <section class="section">
          <h2>Speaking complete</h2>
          <div class="controls">
            <button class="btn" data-nav="#/speak">Practice again</button>
            <button class="btn secondary" data-nav="#/">Home</button>
          </div>
        </section>
      `;
      root.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => navigate(b.getAttribute('data-nav'))));
    }

    renderCurrent();
  }

  function renderReading(root) {
    const passages = state.passages.slice(0, 3);
    if (passages.length === 0) {
      return root.innerHTML = `<section class="section"><h2>Reading</h2><p class="muted">No passages found.</p></section>`;
    }
    let index = 0;
    let score = 0;

    function renderCurrent() {
      const p = passages[index];
      root.innerHTML = `
        <section class="section">
          <h2>${escapeHtml(p.title)}</h2>
          <p class="spaced" style="line-height:1.6">${escapeHtml(p.text)}</p>
          <div class="spaced">
            ${p.questions.map((q, qi) => `
              <div class="spaced">
                <div><strong>Q${qi + 1}.</strong> ${escapeHtml(q.q)}</div>
                <div class="grid-2 spaced">
                  ${q.options.map((opt, oi) => `<label><input type="radio" name="q${qi}" value="${oi}"> ${escapeHtml(opt)}</label>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          <div class="controls spaced">
            <button class="btn" id="submit">Submit</button>
          </div>
          <div class="pill">${index + 1} / ${passages.length}</div>
        </section>
      `;
      $("#submit", root).addEventListener('click', () => {
        let correct = 0;
        p.questions.forEach((q, qi) => {
          const chosen = root.querySelector(`input[name="q${qi}"]:checked`);
          const choice = chosen ? Number(chosen.value) : -1;
          if (choice === q.answerIndex) correct += 1;
        });
        score += correct;
        addXP(correct * 4);
        next();
      });
    }

    function next() {
      index += 1;
      if (index >= passages.length) return finish();
      renderCurrent();
    }

    function finish() {
      root.innerHTML = `
        <section class="section">
          <h2>Reading complete</h2>
          <p class="muted">Total correct answers: ${score}</p>
          <div class="controls">
            <button class="btn" data-nav="#/reading">Read again</button>
            <button class="btn secondary" data-nav="#/">Home</button>
          </div>
        </section>
      `;
      root.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => navigate(b.getAttribute('data-nav'))));
    }

    renderCurrent();
  }

  function renderSettings(root) {
    const p = readProgress();
    const theme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
    root.innerHTML = `
      <section class="section">
        <h2>Settings</h2>
        <div class="spaced">
          <label>Theme
            <select id="theme">
              <option value="light" ${theme === 'light' ? 'selected' : ''}>Light</option>
              <option value="dark" ${theme === 'dark' ? 'selected' : ''}>Dark</option>
            </select>
          </label>
        </div>
        <div class="spaced">
          <label>Daily goal (XP)
            <input id="goal" type="number" min="10" max="500" step="10" value="${p.dailyGoal}" />
          </label>
        </div>
        <div class="controls spaced">
          <button class="btn" id="save">Save</button>
          <button class="btn secondary" id="export">Export progress</button>
          <label class="btn secondary" for="importFile" style="cursor:pointer">Import progress</label>
          <input type="file" id="importFile" accept="application/json" style="display:none" />
          <button class="btn danger" id="reset">Reset progress</button>
        </div>
      </section>
    `;

    $("#save", root).addEventListener('click', () => {
      const goal = Number($("#goal", root).value) || 50;
      const themeVal = $("#theme", root).value;
      const prog = readProgress();
      prog.dailyGoal = Math.max(10, Math.min(500, goal));
      writeProgress(prog);
      setTheme(themeVal);
      alert('Saved');
    });
    $("#export", root).addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(readProgress(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `english-progress-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    });
    $("#importFile", root).addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        writeProgress({ ...DEFAULT_PROGRESS, ...data, leitner: { ...data.leitner } });
        alert('Imported successfully');
        updateHeaderStats();
      } catch (err) { alert('Failed to import'); }
    });
    $("#reset", root).addEventListener('click', () => {
      if (!confirm('Reset all progress? This cannot be undone.')) return;
      writeProgress({ ...DEFAULT_PROGRESS, lastActiveDate: getTodayKey(), streak: 1 });
      alert('Progress reset');
      updateHeaderStats();
    });
  }

  // helpers
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }
  function normalize(s) {
    return String(s || '').trim().toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, ' ');
  }
  function isAnswerCorrect(input, answer) {
    return normalize(input) === normalize(answer);
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // embedded fallback datasets
  function getEmbeddedWords() {
    return [
      { id: 'w1', word: 'apple', meaning: 'a round fruit with red or green skin', example: 'She ate an apple for lunch.' },
      { id: 'w2', word: 'book', meaning: 'a written work printed on pages bound together', example: 'He is reading a book.' },
      { id: 'w3', word: 'quick', meaning: 'moving fast or doing something in a short time', example: 'The quick fox jumped.' },
      { id: 'w4', word: 'beautiful', meaning: 'pleasing the senses or mind aesthetically', example: 'It is a beautiful day.' },
      { id: 'w5', word: 'journey', meaning: 'an act of traveling from one place to another', example: 'The journey took three days.' },
      { id: 'w6', word: 'consider', meaning: 'think carefully about something', example: 'Consider the options before deciding.' },
      { id: 'w7', word: 'improve', meaning: 'make or become better', example: 'Practice helps you improve.' },
      { id: 'w8', word: 'challenge', meaning: 'a difficult task or problem', example: 'Learning a language is a challenge.' },
      { id: 'w9', word: 'achieve', meaning: 'successfully bring about or reach a desired objective', example: 'You can achieve your goals.' },
      { id: 'w10', word: 'curious', meaning: 'eager to know or learn something', example: 'She is curious about science.' },
      { id: 'w11', word: 'delicious', meaning: 'highly pleasant to the taste', example: 'The cake was delicious.' },
      { id: 'w12', word: 'efficient', meaning: 'achieving maximum productivity with minimum wasted effort', example: 'An efficient process saves time.' },
      { id: 'w13', word: 'frequent', meaning: 'occurring or done many times at short intervals', example: 'Frequent breaks can help focus.' },
      { id: 'w14', word: 'notion', meaning: 'a conception of or belief about something', example: 'He rejected the notion.' },
      { id: 'w15', word: 'persuade', meaning: 'cause someone to do something through reasoning', example: 'She tried to persuade him.' },
      { id: 'w16', word: 'relevant', meaning: 'closely connected or appropriate to the matter', example: 'Keep the examples relevant.' },
      { id: 'w17', word: 'scarce', meaning: 'insufficient for the demand; rare', example: 'Water is scarce in the desert.' },
      { id: 'w18', word: 'thorough', meaning: 'complete with regard to every detail', example: 'He gave a thorough explanation.' },
      { id: 'w19', word: 'vivid', meaning: 'producing powerful feelings or strong images', example: 'She has vivid memories.' },
      { id: 'w20', word: 'yield', meaning: 'produce or provide; give way to arguments', example: 'The farm can yield enough crops.' }
    ];
  }

  function getEmbeddedPassages() {
    return [
      {
        id: 'p1',
        title: 'Morning Routines',
        text: 'Many people start their day with a routine. They might drink a glass of water, stretch, and make a healthy breakfast. Having a routine can help you feel prepared and focused for the tasks ahead.',
        questions: [
          { q: 'What is one benefit of having a routine?', options: ['It makes you hungry', 'It helps you focus', 'It wastes time', 'It keeps you awake at night'], answerIndex: 1 },
          { q: 'What might people do after waking up?', options: ['Eat dessert', 'Stretch', 'Go to a concert', 'Drive to work immediately'], answerIndex: 1 },
          { q: 'What is the main idea of the passage?', options: ['How to cook breakfast', 'Why routines are boring', 'Benefits of morning routines', 'A story about a concert'], answerIndex: 2 }
        ]
      },
      {
        id: 'p2',
        title: 'Learning a Language',
        text: 'Learning a new language takes time and patience. Practicing a little every day is more effective than studying a lot only once a week. Listening, speaking, reading, and writing are all important skills to develop.',
        questions: [
          { q: 'What helps learning a language?', options: ['Studying once a month', 'Practicing a little daily', 'Avoiding speaking', 'Only reading books'], answerIndex: 1 },
          { q: 'Which skills are important?', options: ['Only writing', 'Only reading', 'All four main skills', 'Only listening'], answerIndex: 2 },
          { q: 'What is required besides time?', options: ['Patience', 'Money', 'Travel', 'Luck'], answerIndex: 0 }
        ]
      }
    ];
  }

  // boot
  window.addEventListener('load', async () => {
    applySavedTheme();
    ensureProgress();
    await loadData();
    window.addEventListener('hashchange', handleRoute);
    document.body.addEventListener('click', (e) => {
      const el = e.target.closest('[data-nav]');
      if (el) { e.preventDefault(); navigate(el.getAttribute('data-nav')); }
    });
    handleRoute();
  });

  return {};
})();

