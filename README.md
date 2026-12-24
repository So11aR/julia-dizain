# julia-dizain

Сайт архитектурного бюро Юлии Солнцевой.

## Nuxt 4 (Vue 3)

Новая версия сайта собрана на Nuxt 4 + Vue 3 + TypeScript + SCSS и генерируется в статику.

```bash
pnpm install
pnpm dev        # локальная разработка
pnpm generate   # статическая сборка в .output/public
pnpm preview    # предпросмотр собранной статики
pnpm typecheck  # проверка типов
```

Исходники приложения находятся в `app/`, статические ассеты — в `public/`.

## Legacy Gulp

Старая версия на Gulp сохранена и продолжает работать:

```bash
pnpm legacy:dev   # gulp
pnpm legacy:docs  # gulp docs
```
