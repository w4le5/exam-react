# Вариант 4. Сотрудники

Экзаменационный проект по React: список сотрудников с DummyJSON (`/users`).

## Запуск

```bash
npm i
npm run dev
```

## Стек

Vite + React + TypeScript, React Router, Redux Toolkit + RTK Query, redux-persist, React Hook Form + Zod.

## Что сделано

**Уровень 1:** список `/`, детальная `/users/:id`, 404; данные через RTK Query (`src/api/api.ts`, типы в `src/api/types.ts`); индикатор загрузки и сообщение об ошибке.

**Уровень 2:** пагинация по 12 (`limit`/`skip`), поиск `/users/search` с debounce 400 мс, сортировка по фамилии/возрасту (`sortBy`/`order`); `page`, `q`, `sortBy`, `order` хранятся в URL; избранное в slice + redux-persist, страница `/favorites`, счётчик в шапке; пустые состояния; экран «не найдено» для несуществующего id; вёрстка под 360 px.

**Уровень 3:** вход `POST /auth/login` (`emilys` / `emilyspass`), токен в persist, профиль из `GET /auth/me` в шапке, выход; `/users/new` только после входа (иначе редирект на `/login`); форма на RHF + Zod; отправка `POST /users/add`.

## Заметки

- DummyJSON не сохраняет созданные записи и всегда отдаёт один и тот же id. Поэтому новые сотрудники хранятся в своём slice (`src/features/created`) с локальным id и показываются первыми на первой странице списка без поиска. Детальная страница созданного сотрудника тоже работает.
- Вместо `redux-persist/lib/storage` используется свой адаптер над localStorage (`src/app/storage.ts`): стандартный импорт ломается при сборке Vite 8.
