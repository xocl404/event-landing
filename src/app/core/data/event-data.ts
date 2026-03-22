import { EventInfo, NavLink, ProgramSlot, SocialLink, Speaker } from '../types/event.types';

export const EVENT_INFO: EventInfo = {
  title: 'Название Вашего Мероприятия',
  date: 'ДД.ММ.ГГГГ',
  address: 'Адрес Проведения',
  description: 'Краткое описание вашего мероприятия. Здесь вы можете рассказать о главной теме и целях.',
  longDescription:
    'Подробное описание вашего мероприятия. Расскажите, что ждёт участников, ' +
    'какие темы будут обсуждаться, и почему стоит присоединиться. ' +
    'Это отличная возможность для нетворкинга и обмена опытом.',
  contactEmail: 'email@example.com',
  contactPhone: '+7 (000) 000-00-00',
  mapUrl: 'https://maps.google.com',
};

export const SPEAKERS: Speaker[] = [
  {
    id: 1,
    name: 'Спикер 1',
    position: 'Должность спикера 1',
    company: 'Компания 1',
    photoUrl: 'https://api.dicebear.com/9.x/initials/svg?seed=S1&backgroundColor=3B82F6',
    bio: 'Краткая биография спикера 1. Расскажите об опыте и достижениях.',
  },
  {
    id: 2,
    name: 'Спикер 2',
    position: 'Должность спикера 2',
    company: 'Компания 2',
    photoUrl: 'https://api.dicebear.com/9.x/initials/svg?seed=S2&backgroundColor=10B981',
    bio: 'Краткая биография спикера 2. Расскажите об опыте и достижениях.',
  },
  {
    id: 3,
    name: 'Спикер 3',
    position: 'Должность спикера 3',
    company: 'Компания 3',
    photoUrl: 'https://api.dicebear.com/9.x/initials/svg?seed=S3&backgroundColor=8B5CF6',
    bio: 'Краткая биография спикера 3. Расскажите об опыте и достижениях.',
  },
  {
    id: 4,
    name: 'Спикер 4',
    position: 'Должность спикера 4',
    company: 'Компания 4',
    photoUrl: 'https://api.dicebear.com/9.x/initials/svg?seed=S4&backgroundColor=F59E0B',
    bio: 'Краткая биография спикера 4. Расскажите об опыте и достижениях.',
  },
];

export const PROGRAM: ProgramSlot[] = [
  {
    id: 1,
    time: '00:00 — 00:00',
    title: 'Название секции 1',
    speaker: '',
    description: 'Описание секции 1. Расскажите, что будет происходить.',
    tags: ['Тег 1'],
  },
  {
    id: 2,
    time: '00:00 — 00:00',
    title: 'Название секции 2',
    speaker: 'Спикер 1',
    description: 'Описание секции 2. Расскажите, что будет происходить.',
    tags: ['Тег 1', 'Тег 2'],
  },
  {
    id: 3,
    time: '00:00 — 00:00',
    title: 'Название секции 3',
    speaker: 'Спикер 2',
    description: 'Описание секции 3. Расскажите, что будет происходить.',
    tags: ['Тег 1', 'Тег 3'],
  },
  {
    id: 4,
    time: '00:00 — 00:00',
    title: 'Название секции 4',
    speaker: 'Спикер 3',
    description: 'Описание секции 4. Расскажите, что будет происходить.',
    tags: ['Тег 2', 'Тег 3'],
  },
  {
    id: 5,
    time: '00:00 — 00:00',
    title: 'Название секции 5',
    speaker: '',
    description: 'Описание секции 5. Расскажите, что будет происходить.',
    tags: ['Тег 1'],
  },
  {
    id: 6,
    time: '00:00 — 00:00',
    title: 'Название секции 6',
    speaker: 'Спикер 4',
    description: 'Описание секции 6. Расскажите, что будет происходить.',
    tags: ['Тег 2', 'Тег 4'],
  },
];

export const NAV_LINKS: NavLink[] = [
  { label: 'О мероприятии', fragment: 'about' },
  { label: 'Спикеры', fragment: 'speakers' },
  { label: 'Программа', fragment: 'program' },
  { label: 'Регистрация', fragment: 'registration' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Соцсеть 1', url: '#', icon: 'social-1' },
  { name: 'Соцсеть 2', url: '#', icon: 'social-2' },
  { name: 'Соцсеть 3', url: '#', icon: 'social-3' },
];
