# Event Landing — Шаблон лендинга мероприятия

Готовый шаблон одностраничного сайта для мероприятий, конференций и митапов на Angular. Все данные — заглушки, легко заменяемые на реальный контент. Проект создан как демонстрация навыков Senior Angular-разработчика.

## Скриншоты

### Главный экран
![Hero](screenshots/hero.png)

### О мероприятии
![About](screenshots/about.png)

### Спикеры
![Speakers](screenshots/speakers.png)

### Программа
![Program](screenshots/program.png)

### Регистрация
![Registration](screenshots/registration.png)

### Мобильная версия
<p align="center">
  <img src="screenshots/mobile.png" alt="Mobile" width="320" />
</p>

## Технический стек

| Технология | Версия / Детали |
|---|---|
| Angular | 21 (Standalone, без NgModules) |
| TypeScript | 5.9+ (strict, noImplicitAny) |
| Стили | Tailwind CSS 3.4 + SCSS |
| SSR | Angular SSR + Hydration |
| Состояние | Angular Signals (signal, computed) |
| Формы | Typed Reactive Forms + кастомные валидаторы |
| Change Detection | OnPush во всех компонентах |
| Control Flow | @if, @for, @switch, @defer |

## Возможности

- **Hero-секция** — полноэкранный баннер с градиентом, датой, адресом и CTA-кнопками
- **О мероприятии** — описание, статистика в цифрах, три feature-карточки
- **Спикеры** — сетка карточек с фото, должностью и биографией
- **Программа** — таймлайн расписания с тегами и спикерами
- **Регистрация** — форма с валидацией (имя, email, телефон), состояния idle/loading/success/error
- **Cookie-баннер** — согласие на cookies с сохранением выбора
- **Политика конфиденциальности** — отдельная страница (lazy-loaded)
- **Адаптивность** — mobile-first, корректно работает на всех экранах
- **Анимации** — плавное появление секций при скролле (IntersectionObserver)
- **SEO** — мета-теги, Open Graph, семантическая разметка

## Структура проекта

```
src/app/
├── core/                          # Ядро приложения
│   ├── types/event.types.ts       # Интерфейсы данных
│   ├── data/event-data.ts         # Статические данные (заглушки)
│   ├── services/
│   │   ├── event-data.service.ts  # Signal-based сервис данных
│   │   ├── scroll.service.ts      # Плавный скролл
│   │   ├── cookie.service.ts      # Работа с cookies
│   │   └── loading.service.ts     # Состояние загрузки HTTP
│   ├── validators/
│   │   ├── email.validator.ts     # Кастомный валидатор email
│   │   └── phone.validator.ts     # Кастомный валидатор телефона
│   └── interceptors/
│       ├── loading.interceptor.ts # Перехватчик загрузки
│       └── error.interceptor.ts   # Перехватчик ошибок HTTP
├── shared/                        # Переиспользуемые компоненты
│   ├── components/
│   │   ├── ui-button/             # Кнопка (primary/secondary/outline)
│   │   ├── ui-input/              # Инпут с ControlValueAccessor
│   │   ├── ui-card/               # Карточка с hover-эффектом
│   │   ├── ui-skeleton/           # Скелетон загрузки
│   │   └── cookie-banner/         # Баннер согласия на cookies
│   └── directives/
│       └── fade-in.directive.ts   # Анимация появления при скролле
├── features/                      # Секции лендинга
│   ├── hero/                      # Главный экран
│   ├── about/                     # О мероприятии
│   ├── speakers/                  # Спикеры
│   ├── program/                   # Программа
│   ├── registration/              # Форма регистрации
│   └── privacy/                   # Политика конфиденциальности
└── layout/                        # Каркас страницы
    ├── header/                    # Шапка с навигацией
    ├── footer/                    # Подвал
    └── main-layout/               # Компоновка секций + @defer
```

## Быстрый старт

```bash
# Клонировать репозиторий
git clone https://github.com/xocl404/event-landing.git
cd event-landing

# Установить зависимости
npm install

# Запустить dev-сервер
ng serve
```

Откройте `http://localhost:4200` в браузере.

## Сборка для продакшена

```bash
ng build
```

Результат будет в `dist/event-landing/`. Для запуска SSR-сервера:

```bash
node dist/event-landing/server/server.mjs
```

## Как заменить контент

Все данные-заглушки находятся в одном файле — `src/app/core/data/event-data.ts`. Замените значения в константах:

- `EVENT_INFO` — название, дата, адрес, описание, контакты
- `SPEAKERS` — массив спикеров (имя, должность, компания, фото, био)
- `PROGRAM` — расписание (время, название, спикер, описание, теги)
- `NAV_LINKS` — пункты навигации
- `SOCIAL_LINKS` — ссылки на соцсети

Цветовая схема настраивается через CSS-переменные в `src/styles.scss`:

```scss
:root {
  --primary-color: #3B82F6;
  --secondary-color: #1E40AF;
  --accent-color: #10B981;
  --text-color: #1F2937;
  --bg-color: #FFFFFF;
}
```

## Лицензия

MIT
