const GAMES = [
  {
    id: "english",
    title: "English Flashcards",
    kicker: "Тренажёр",
    subtitle: "Английские глаголы",
    description:
      "110 неправильных и 41 правильный глагол: карточки с тремя формами, IPA, озвучкой и четырьмя режимами тренировки.",
    details:
      "Офлайн-тренажёр английских глаголов с карточками, прогрессом, XP, монетами, уровнями и 16 темами оформления. Работает как веб-версия, настольное приложение Windows и Android-приложение.",
    features: [
      "Карточки с тремя формами, переводом, IPA и озвучкой",
      "Четыре режима тренировки и отдельный прогресс каждого",
      "Список слов, слабые слова, XP, монеты, уровни и серии",
      "16 тем, компактный режим и магазин подсказок",
      "Веб-версия, Windows и Android из одного проекта"
    ],
    tags: ["Английский", "Карточки", "Офлайн", "Tkinter"],
    platforms: ["Веб", "Windows", "Android"],
    accent: "#38e8ff",
    cover: "assets/cover-english.svg",
    icon: "assets/english.svg",
    repo: "https://github.com/slavamatonin2012-sudo/english-flashcards",
    local: null,
    run: "Запустите setup.bat один раз, затем English.bat — откроется веб-версия. Настольная версия запускается через English-Desktop.bat."
  },
  {
    id: "school",
    title: "Капитанская дочка",
    kicker: "Викторина",
    subtitle: "Игра по повести Пушкина",
    description:
      "Настольная игра-викторина: команды крутят колесо, отвечают на 50 вопросов по тексту повести и зарабатывают очки.",
    details:
      "Игра для класса или семейного вечера: 2–6 команд, колесо с номиналами 5–25, карточки с вопросами и ответами, рейтинг и звуковое сопровождение. Интерфейс оформлен как раскрытая книга.",
    features: [
      "50 вопросов строго по тексту повести",
      "Команды от 2 до 6, по 200 очков у каждой",
      "Колесо с плавным вращением и щелчками",
      "Карточки-перевороты, начисление и списание очков",
      "Windows-версия, APK и офлайн HTML для доски"
    ],
    tags: ["Литература", "Викторина", "Школа", "Python"],
    platforms: ["Windows", "Android", "HTML"],
    accent: "#ffc46b",
    cover: "assets/cover-school.svg",
    icon: "assets/school.png",
    repo: "https://github.com/slavamatonin2012-sudo/kapitanskaya-dochka",
    local: "../school/Капитанская дочка.html",
    run: "Откройте «Капитанская дочка.exe» или HTML-файл в браузере. Для запуска из исходника: python kapitanskaya_dochka.py."
  },
  {
    id: "messenger",
    title: "Семейный чат",
    kicker: "Мессенджер",
    subtitle: "Self-hosted Family Chat",
    description:
      "Собственный мессенджер для семьи: личные и групповые чаты, файлы, опросы, звонки, push-уведомления и Android-клиент.",
    details:
      "Полноценный чат на FastAPI и SQLite, который живёт на вашем компьютере. Работает в домашней сети и через Cloudflare Tunnel, поддерживает WebRTC-звонки, Web Push и Windows-уведомления.",
    features: [
      "Личные и групповые чаты с ролями и правами",
      "Фото, видео, аудио, голосовые, файлы и альбомы",
      "Реакции, ответы, пересылка, закрепление и поиск",
      "Опросы, отложенные сообщения и напоминания",
      "WebRTC-звонки, Web Push и Android-приложение",
      "ИИ-помощник для текста и изображений"
    ],
    tags: ["FastAPI", "SQLite", "WebSocket", "WebRTC"],
    platforms: ["Веб", "Windows", "Android"],
    accent: "#43e6a0",
    cover: "assets/cover-messenger.svg",
    icon: "assets/messenger.png",
    repo: "https://github.com/slavamatonin2012-sudo/family-chat",
    local: null,
    run: "Создайте .venv, установите requirements.txt и запустите run.bat. Чат откроется на http://127.0.0.1:8080."
  },
  {
    id: "browser",
    title: "Nova Browser",
    kicker: "Браузер",
    subtitle: "Свой браузер на PySide6",
    description:
      "Лёгкий браузер для Windows на Python и Qt WebEngine: вкладки, закладки, три поисковика, масштаб и тёмный интерфейс.",
    details:
      "Nova Browser построен на PySide6 и Chromium через Qt WebEngine. Это полноценный десктопный браузер со вкладками, адресной строкой, закладками, поиском по странице и собственной стартовой страницей.",
    features: [
      "Вкладки: создание, закрытие, перетаскивание",
      "Адресная строка: URL или поисковый запрос",
      "Поисковики: Google, Яндекс, DuckDuckGo",
      "Панель закладок и сохранение в bookmarks.json",
      "Поиск по странице, масштаб и полноэкранный режим",
      "Проверка подключения, очистка кэша и своя стартовая страница"
    ],
    tags: ["PySide6", "Qt WebEngine", "Python", "Windows"],
    platforms: ["Windows"],
    accent: "#60a5fa",
    cover: "assets/cover-browser.svg",
    icon: "assets/cover-browser.svg",
    repo: "https://github.com/slavamatonin2012-sudo/nova-browser",
    local: null,
    run: "Запустите run.bat: он создаст .venv, установит PySide6 и откроет браузер без окна консоли."
  }
];

const grid = document.getElementById("games-grid");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const filters = Array.from(document.querySelectorAll(".chip"));
const modal = document.getElementById("game-modal");
const modalCover = document.getElementById("modal-cover");
const modalTitle = document.getElementById("modal-title");
const modalSubtitle = document.getElementById("modal-subtitle");
const modalDescription = document.getElementById("modal-description");
const modalFeatures = document.getElementById("modal-features");
const modalTags = document.getElementById("modal-tags");
const modalActions = document.getElementById("modal-actions");
const modalRun = document.getElementById("modal-run");
const modalClose = document.getElementById("modal-close");
const statGames = document.getElementById("stat-games");
const statRepos = document.getElementById("stat-repos");

let activeFilter = "all";
let lastFocused = null;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function localHref(path) {
  return encodeURI(path).replace(/#/g, "%23").replace(/\?/g, "%3F");
}

function matches(game, query) {
  if (activeFilter !== "all" && !game.platforms.includes(activeFilter)) return false;
  if (!query) return true;
  const haystack = [game.title, game.subtitle, game.description, game.tags.join(" "), game.platforms.join(" ")]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function cardTemplate(game, index) {
  const platforms = game.platforms
    .map((p) => `<span class="platform">${escapeHtml(p)}</span>`)
    .join("");
  const tags = game.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  const localButton = game.local
    ? `<a class="btn btn--ghost" href="${localHref(game.local)}" target="_blank" rel="noopener">Играть</a>`
    : `<button class="btn btn--ghost" type="button" data-details="${game.id}">Подробнее</button>`;

  return `
    <article class="game-card" style="--card-accent:${game.accent}; animation-delay:${index * 70}ms">
      <div class="game-card__cover">
        <img src="${game.cover}" alt="${escapeHtml(game.title)} — обложка" loading="lazy" width="1200" height="675">
        <div class="platforms">${platforms}</div>
      </div>
      <div class="game-card__body">
        <span class="game-card__kicker">${escapeHtml(game.kicker)}</span>
        <h3>${escapeHtml(game.title)}</h3>
        <p class="game-card__desc">${escapeHtml(game.description)}</p>
        <div class="tags">${tags}</div>
        <div class="game-card__actions">
          <a class="btn btn--primary" href="${game.repo}" target="_blank" rel="noopener">GitHub</a>
          ${localButton}
        </div>
      </div>
    </article>`;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = GAMES.filter((game) => matches(game, query));
  grid.innerHTML = visible.map(cardTemplate).join("");
  empty.hidden = visible.length > 0;
  statGames.textContent = String(GAMES.length);
  statRepos.textContent = String(GAMES.filter((game) => game.repo).length);

  requestAnimationFrame(() => {
    document.querySelectorAll(".game-card").forEach((card) => card.classList.add("is-visible"));
  });
}

function openModal(id) {
  const game = GAMES.find((item) => item.id === id);
  if (!game) return;

  lastFocused = document.activeElement;
  modalCover.src = game.cover;
  modalCover.alt = `${game.title} — обложка`;
  modalTitle.textContent = game.title;
  modalSubtitle.textContent = `${game.kicker} · ${game.subtitle}`;
  modalDescription.textContent = game.details;
  modalFeatures.innerHTML = game.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("");
  modalTags.innerHTML = game.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

  const localLink = game.local
    ? `<a class="btn btn--ghost" href="${localHref(game.local)}" target="_blank" rel="noopener">Играть локально</a>`
    : "";
  modalActions.innerHTML = `
    <a class="btn btn--primary" href="${game.repo}" target="_blank" rel="noopener">Открыть на GitHub</a>
    ${localLink}
  `;
  modalRun.innerHTML = `<strong>Запуск:</strong> ${escapeHtml(game.run)}`;

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeModal() {
  if (modal.open) modal.close();
  else modal.removeAttribute("open");
  document.body.classList.remove("modal-open");
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

grid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-details]");
  if (trigger) openModal(trigger.dataset.details);
});

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".game-card");
  if (!card || event.target.closest("a, button")) return;
  const title = card.querySelector("h3");
  if (!title) return;
  const game = GAMES.find((item) => item.title === title.textContent);
  if (game) openModal(game.id);
});

filters.forEach((chip) => {
  chip.addEventListener("click", () => {
    filters.forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    activeFilter = chip.dataset.filter;
    render();
  });
});

search.addEventListener("input", render);
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== search) {
    event.preventDefault();
    search.focus();
  }
});

document.getElementById("year").textContent = String(new Date().getFullYear());
render();
