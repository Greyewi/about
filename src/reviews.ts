import type { ServiceId } from './i18n/types'

// Rating on Profi.ru (see PROFI_URL in seo.ts). Update by hand when it changes.
export const PROFI_RATING = { value: 5, count: 18 }

// Student reviews copied verbatim from Profi.ru. They are in Russian and are shown on RU pages only.
export interface Review {
  author: string
  // YYYY-MM-DD
  date: string
  topic: string
  text: string
}

const vladimir: Review = {
  author: 'Владимир',
  date: '2026-03-22',
  topic: 'Обучение вайб-кодингу',
  text: 'Очень системная подача материала для обучения. Несмотря на сложность темы "создание программного обеспечения", Профи погружает в неё объясняя сложные вещи простыми словами.',
}

const boris: Review = {
  author: 'Борис',
  date: '2024-06-03',
  topic: 'Обучение Node.js',
  text: 'Очень толковый и опытный специалист, составляет план обучение, грамотно все объясняет, дает материалы на изучение и домашние задания. Всем рекомендую!',
}

const MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь']

// "март 2026" from "2026-03-22". Formatted by hand, not with Intl, so the server
// and the browser render the same text in any time zone.
export const reviewMonth = (date: string): string => {
  const [year, month] = date.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}

export const REVIEWS_BY_SERVICE: Partial<Record<ServiceId, Review[]>> = {
  claudeCode: [vladimir],
  ai: [vladimir],
  qa: [
    {
      author: 'Олег',
      date: '2026-09-30',
      topic: 'Обучение тестированию программного обеспечения',
      text: 'Подача , подробно и с практикой все объясняет.',
    },
    {
      author: 'Ирина',
      date: '2021-12-16',
      topic: 'Обучение тестированию программного обеспечения',
      text: 'Сергей помогал разбираться с боевой задачей. Быстро вник в проблемы, доступно рассказал теорию по проблемным местам, рассказал про полезные инструменты, помог с написанием кода. Я очень довольна, спасибо!',
    },
  ],
  mentoring: [
    boris,
    {
      author: 'Евгений',
      date: '2020-09-24',
      topic: 'Обучение вёрстке веб-страниц, Javascript',
      text: 'Очень приятный и легкий в общении, компетентный и грамотный. Помог разобрать интересующие меня вопросы и дал рекомендации по тому, что я должен сделать самостоятельно.',
    },
  ],
  backendMentoring: [boris],
  frontendMentoring: [
    {
      author: 'Максим',
      date: '2022-10-30',
      topic: 'Обучение React',
      text: 'Очень компетентный специалист. Помог разобраться с React.',
    },
    boris,
  ],
}
