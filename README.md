# julia-dizain

Сайт архитектурного бюро Юлии Солнцевой.

## Nuxt 4 (Vue 3)

Сайт собран на Nuxt 4 + Vue 3 + TypeScript + SCSS и генерируется в статику.

```bash
pnpm install
pnpm dev        # локальная разработка
pnpm generate   # статическая сборка в .output/public
pnpm preview    # предпросмотр собранной статики
pnpm typecheck  # проверка типов
```

## Структура проекта

```text
app/               # исходники приложения: страницы, компоненты, стили, данные
public/            # статические ассеты, которые копируются в сборку как есть
├── fonts/         # шрифты
└── img/           # изображения и видео
```

## Изображения

Новые изображения добавляются в `public/img/`. Для проекта лучше создавать отдельную подпапку:

```text
public/img/new-project/
├── pic-01.webp
├── pic-01@2x.webp
├── pic-02.webp
└── pic-02@2x.webp
```

Используется схема с обычным изображением (`1x`) и retina-версией (`@2x`).

В компонентах Vue:

```html
<img
  src="/img/new-project/pic-01.webp"
  srcset="/img/new-project/pic-01.webp 1x, /img/new-project/pic-01@2x.webp 2x"
  alt=""
/>
```

В SCSS для фоновых изображений:

```scss
background-image: url('/img/new-project/pic-01.webp');

@media (min-resolution: 2dppx) {
  background-image: url('/img/new-project/pic-01@2x.webp');
}
```

Ссылки указываются от корня сайта — `/img/...`. Всё содержимое `public/` автоматически копируется в корень готового сайта при сборке. Редактировать файлы в `.output/` или `dist` вручную не нужно.

## Сборка и деплой

```bash
pnpm generate
```

После сборки готовая статика находится в `.output/public`.

`dist` — это символическая ссылка на `.output/public`, создаваемая при сборке:

```text
dist -> .output/public
```

`dist` и `.output/public` содержат одно и то же. На хостинг нужно загружать содержимое `.output/public` (или `dist`, если хостинг ищет именно эту папку).

`.nuxt/`, `.output/` и `dist` являются генерируемыми артефактами, добавлены в `.gitignore` и перезаписываются при следующей сборке.
