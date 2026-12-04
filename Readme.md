# Менеджер задач (UNFO. TASKMANAGER)

Личный учебный проект с интенсива [HTML Academy](https://htmlacademy.ru) «[Профессиональный JavaScript, уровень 2](https://htmlacademy.ru/intensive/ecmascript)». Данные учебные: мок-API, без настоящего бэкенда.

Студент: [Сергей Иншаков](https://up.htmlacademy.ru/ecmascript/8/user/59949).

![Доска задач](docs/main-screen.png)

## Требования

**Node.js 24 или новее** (`engines.node`: `>=24` в `package.json`).

## Запуск

```
npm install
npm start
```

`npm start` поднимает webpack-dev-server на порту 3000: [http://localhost:3000](http://localhost:3000).

- `npm run build` — сборка `bundle.js` в `public`.
- `npm test` — проверка `src` через ESLint.

## Функционал

- Доска карточек: название, срок, теги, цвет, дни повтора.
- Фильтры: все, просроченные, на сегодня, повторяющиеся.
- Редактирование и удаление через `src/services/provider.js` и мок-API.
- Офлайн: кэш задач в `localStorage`, в заголовке вкладки пометка `[OFFLINE]`, синхронизация при возврате сети.
- Экран статистики: диаграммы по дням, тегам и цветам (Chart.js) за выбранный период (flatpickr).

## Что в интерфейсе не работает

Эти элементы есть в разметке, но клик ничего не делает:

- пункты меню **ADD NEW TASK** и **SEARCH** (`src/menu.js` вешает события только на TASKS и STATISTIC); поле поиска и блок результатов остаются скрытыми;
- кнопка **load more**;
- на карточке и в форме редактирования: **archive** и **favorites** (у favorites ещё класс `card__btn--disabled`);
- хештеги на карточке просмотра;
- в форме редактирования: удаление хештега, поле «Type new hashtag here», выбор картинки (`card__img-input`).

Эти фильтры кликаются, но список всегда пустой: в `src/utils.js` `filterTasks` для них возвращает `[]`.

- **favorites**, **tags**, **archive**.

Рабочие фильтры в том же списке: all, overdue, today, repeating.
