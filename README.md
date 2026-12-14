# Игры slavamatonin — локальный сайт

Статическая витрина четырёх проектов с ссылками на GitHub. Без сервера и сборки:
достаточно открыть `index.html` в браузере.

## Файлы

| Файл | Назначение |
|---|---|
| `index.html` | Разметка страницы |
| `styles.css` | Оформление, адаптивность, анимации |
| `app.js` | Список игр, поиск, фильтры, окно с подробностями |
| `assets/` | Обложки и иконки игр |

## Как открыть

Двойной клик по `index.html` или:

```powershell
start index.html
```

## Как добавить игру

Добавьте объект в массив `GAMES` в начале `app.js`:

```js
{
  id: "my-game",
  title: "Моя игра",
  kicker: "Жанр",
  subtitle: "Короткий подзаголовок",
  description: "Описание для карточки.",
  details: "Подробное описание для окна.",
  features: ["Возможность 1", "Возможность 2"],
  tags: ["Тег"],
  platforms: ["Windows"],
  accent: "#38e8ff",
  cover: "assets/cover-my-game.svg",
  icon: "assets/icon.png",
  repo: "https://github.com/slavamatonin2012-sudo/my-game",
  local: null,
  run: "Как запустить игру."
}
```

Обложку положите в `assets/` (подойдёт SVG, PNG или JPG).

## Сайт в интернете

Сайт опубликован на GitHub Pages:

- **https://slavamatonin2012-sudo.github.io/**
- репозиторий: https://github.com/slavamatonin2012-sudo/slavamatonin2012-sudo.github.io

Обновление: `git add -A`, `git commit -m "..."`, `git push` — GitHub Pages
пересоберёт сайт автоматически. Учтите: ссылки на приватные репозитории игр
у посетителей не откроются — репозитории нужно сделать публичными.
