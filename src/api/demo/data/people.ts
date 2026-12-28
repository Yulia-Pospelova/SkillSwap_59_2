import type { Gender } from '@/shared/types'

export interface DemoPerson {
  id: number
  name: string
  email: string
  gender: Gender
  birth_date: string
  city_id: number
  about: string
  date_joined: string
  likes_count: number
  avatar: string
  skill: {
    subcategory_id: number
    title: string
    description: string
  }
  wanted_subcategory_ids: number[]
}

export const DEMO_ACCOUNT_ID = 1
export const DEMO_ACCOUNT_EMAIL = 'demo@skillswap.test'

export const people: DemoPerson[] = [
  {
    id: DEMO_ACCOUNT_ID,
    name: 'Демо-пользователь',
    email: DEMO_ACCOUNT_EMAIL,
    gender: null,
    birth_date: '1995-06-15',
    city_id: 1,
    about: 'Учётная запись для знакомства с сайтом.',
    date_joined: '2026-11-01T10:00:00Z',
    likes_count: 1,
    avatar: 'demo',
    skill: {
      subcategory_id: 18,
      title: 'Домашняя выпечка',
      description: 'Покажу, как печь хлеб и пироги без сложной техники.',
    },
    wanted_subcategory_ids: [9, 23],
  },
  {
    id: 2,
    name: 'Анна Соколова',
    email: 'anna.sokolova@skillswap.test',
    gender: 'female',
    birth_date: '1993-03-12',
    city_id: 2,
    about: 'Работаю переводчиком, люблю долгие прогулки и фотографию.',
    date_joined: '2026-09-04T09:30:00Z',
    likes_count: 14,
    avatar: 'anna',
    skill: {
      subcategory_id: 9,
      title: 'Разговорный английский',
      description:
        'Помогу заговорить без страха: живые темы, произношение, полезные фразы для поездок и работы.',
    },
    wanted_subcategory_ids: [23, 36],
  },
  {
    id: 3,
    name: 'Игорь Лебедев',
    email: 'igor.lebedev@skillswap.test',
    gender: 'male',
    birth_date: '1988-07-25',
    city_id: 1,
    about: 'Руковожу отделом разработки, в свободное время играю на гитаре.',
    date_joined: '2026-08-20T18:00:00Z',
    likes_count: 11,
    avatar: 'igor',
    skill: {
      subcategory_id: 1,
      title: 'Как собрать и удержать команду',
      description:
        'Расскажу, как распределять задачи, проводить встречи один на один и давать обратную связь.',
    },
    wanted_subcategory_ids: [25, 10],
  },
  {
    id: 4,
    name: 'Екатерина Морозова',
    email: 'ekaterina.morozova@skillswap.test',
    gender: 'female',
    birth_date: '1997-11-02',
    city_id: 5,
    about: 'Иллюстратор детских книг. Хочу наконец разобраться с деньгами.',
    date_joined: '2026-10-11T12:15:00Z',
    likes_count: 9,
    avatar: 'ekaterina',
    skill: {
      subcategory_id: 22,
      title: 'Скетчинг для начинающих',
      description:
        'Научу рисовать людей и предметы в блокноте за пару минут, без художественной школы.',
    },
    wanted_subcategory_ids: [17, 2],
  },
  {
    id: 5,
    name: 'Дмитрий Волков',
    email: 'dmitry.volkov@skillswap.test',
    gender: 'male',
    birth_date: '1991-01-30',
    city_id: 3,
    about: 'Тренер по функциональному тренингу, бегаю марафоны.',
    date_joined: '2026-07-15T07:45:00Z',
    likes_count: 12,
    avatar: 'dmitry',
    skill: {
      subcategory_id: 40,
      title: 'Тренировки дома без инвентаря',
      description:
        'Составлю программу на 20 минут в день и покажу, как делать упражнения без травм.',
    },
    wanted_subcategory_ids: [12, 27],
  },
  {
    id: 6,
    name: 'Ольга Кузнецова',
    email: 'olga.kuznetsova@skillswap.test',
    gender: 'female',
    birth_date: '1985-05-19',
    city_id: 6,
    about: 'Бухгалтер с пятнадцатилетним стажем, выращиваю орхидеи.',
    date_joined: '2026-09-28T15:20:00Z',
    likes_count: 6,
    avatar: 'olga',
    skill: {
      subcategory_id: 17,
      title: 'Семейный бюджет',
      description: 'Помогу настроить учёт расходов и откладывать деньги без жёсткой экономии.',
    },
    wanted_subcategory_ids: [36, 22],
  },
  {
    id: 7,
    name: 'Артём Новиков',
    email: 'artem.novikov@skillswap.test',
    gender: 'male',
    birth_date: '1999-09-08',
    city_id: 4,
    about: 'Снимаю короткие ролики для небольших брендов.',
    date_joined: '2026-11-05T20:10:00Z',
    likes_count: 8,
    avatar: 'artem',
    skill: {
      subcategory_id: 24,
      title: 'Монтаж видео на телефоне',
      description: 'Покажу, как снять и смонтировать ролик для соцсетей в бесплатном приложении.',
    },
    wanted_subcategory_ids: [3, 9],
  },
  {
    id: 8,
    name: 'Мария Павлова',
    email: 'maria.pavlova@skillswap.test',
    gender: 'female',
    birth_date: '1994-02-14',
    city_id: 10,
    about: 'Преподаю йогу шесть лет, учу испанский.',
    date_joined: '2026-06-30T08:00:00Z',
    likes_count: 15,
    avatar: 'maria',
    skill: {
      subcategory_id: 36,
      title: 'Утренняя йога',
      description: 'Мягкая практика на 15 минут, чтобы проснуться и размять спину после сна.',
    },
    wanted_subcategory_ids: [11, 18],
  },
  {
    id: 9,
    name: 'Сергей Фёдоров',
    email: 'sergey.fedorov@skillswap.test',
    gender: 'male',
    birth_date: '1982-12-03',
    city_id: 8,
    about: 'Двадцать лет делаю ремонт квартир, люблю порядок в инструментах.',
    date_joined: '2026-10-02T11:40:00Z',
    likes_count: 7,
    avatar: 'sergey',
    skill: {
      subcategory_id: 20,
      title: 'Мелкий ремонт своими руками',
      description: 'Научу менять смеситель, вешать полки и подбирать инструмент без лишних трат.',
    },
    wanted_subcategory_ids: [4, 30],
  },
  {
    id: 10,
    name: 'Алина Захарова',
    email: 'alina.zakharova@skillswap.test',
    gender: 'female',
    birth_date: '2000-04-21',
    city_id: 11,
    about: 'Учусь в магистратуре, увлекаюсь японской культурой.',
    date_joined: '2026-11-18T16:25:00Z',
    likes_count: 4,
    avatar: 'alina',
    skill: {
      subcategory_id: 14,
      title: 'Японский: азбуки с нуля',
      description: 'Хирагана и катакана за месяц, простые фразы и знакомство с иероглифами.',
    },
    wanted_subcategory_ids: [24, 40],
  },
  {
    id: 11,
    name: 'Павел Орлов',
    email: 'pavel.orlov@skillswap.test',
    gender: 'male',
    birth_date: '1990-08-17',
    city_id: 2,
    about: 'Менеджер по продажам B2B, по выходным готовлю для друзей.',
    date_joined: '2026-08-08T13:05:00Z',
    likes_count: 10,
    avatar: 'pavel',
    skill: {
      subcategory_id: 3,
      title: 'Переговоры о цене',
      description:
        'Разберём, как готовиться к разговору, отвечать на возражения и не уступать сразу.',
    },
    wanted_subcategory_ids: [18, 26],
  },
  {
    id: 12,
    name: 'Наталья Белова',
    email: 'natalia.belova@skillswap.test',
    gender: 'female',
    birth_date: '1987-10-09',
    city_id: 13,
    about: 'Психолог, веду группы поддержки, люблю настольные игры.',
    date_joined: '2026-07-27T10:50:00Z',
    likes_count: 13,
    avatar: 'natalia',
    skill: {
      subcategory_id: 38,
      title: 'Как справляться с тревогой',
      description:
        'Простые техники, которые помогают успокоиться перед важным разговором или экзаменом.',
    },
    wanted_subcategory_ids: [22, 13],
  },
  {
    id: 13,
    name: 'Максим Ковалёв',
    email: 'maxim.kovalev@skillswap.test',
    gender: 'male',
    birth_date: '1996-06-06',
    city_id: 7,
    about: 'Пишу музыку для игр, хочу навести порядок в делах.',
    date_joined: '2026-10-24T19:35:00Z',
    likes_count: 5,
    avatar: 'maxim',
    skill: {
      subcategory_id: 25,
      title: 'Музыка на компьютере',
      description: 'Покажу, как записать первый трек в бесплатной программе и свести звук.',
    },
    wanted_subcategory_ids: [6, 9],
  },
  {
    id: 14,
    name: 'Виктория Смирнова',
    email: 'victoria.smirnova@skillswap.test',
    gender: 'female',
    birth_date: '1992-09-27',
    city_id: 9,
    about: 'HR-специалист, провела больше тысячи собеседований.',
    date_joined: '2026-09-12T14:00:00Z',
    likes_count: 9,
    avatar: 'victoria',
    skill: {
      subcategory_id: 5,
      title: 'Резюме, которое читают',
      description:
        'Помогу переписать резюме под вакансию и подготовиться к частым вопросам на собеседовании.',
    },
    wanted_subcategory_ids: [19, 37],
  },
  {
    id: 15,
    name: 'Роман Егоров',
    email: 'roman.egorov@skillswap.test',
    gender: 'male',
    birth_date: '1989-03-03',
    city_id: 12,
    about: 'Фотограф-путешественник, снимаю Сибирь.',
    date_joined: '2026-08-31T06:30:00Z',
    likes_count: 8,
    avatar: 'roman',
    skill: {
      subcategory_id: 23,
      title: 'Пейзажная фотография',
      description:
        'Свет, композиция и обработка: как привезти из поездки снимки, а не просто кадры.',
    },
    wanted_subcategory_ids: [12, 41],
  },
  {
    id: 16,
    name: 'Ксения Попова',
    email: 'ksenia.popova@skillswap.test',
    gender: 'female',
    birth_date: '1998-12-24',
    city_id: 15,
    about: 'Организую пространство в маленьких квартирах.',
    date_joined: '2026-11-22T09:10:00Z',
    likes_count: 3,
    avatar: 'ksenia',
    skill: {
      subcategory_id: 21,
      title: 'Хранение в маленькой квартире',
      description:
        'Расскажу, как разобрать шкаф, найти место для вещей и не возвращаться к беспорядку.',
    },
    wanted_subcategory_ids: [28, 33],
  },
  {
    id: 17,
    name: 'Андрей Васильев',
    email: 'andrey.vasiliev@skillswap.test',
    gender: 'male',
    birth_date: '1984-02-08',
    city_id: 14,
    about: 'Учитель истории, готовлю школьников к олимпиадам.',
    date_joined: '2026-07-09T17:55:00Z',
    likes_count: 6,
    avatar: 'andrey',
    skill: {
      subcategory_id: 34,
      title: 'Как объяснять сложное просто',
      description: 'Приёмы, которые помогают провести понятное занятие для детей или коллег.',
    },
    wanted_subcategory_ids: [23, 20],
  },
  {
    id: 18,
    name: 'Полина Миронова',
    email: 'polina.mironova@skillswap.test',
    gender: 'female',
    birth_date: '1995-07-31',
    city_id: 1,
    about: 'Нутрициолог, люблю готовить простые и полезные блюда.',
    date_joined: '2026-10-16T08:20:00Z',
    likes_count: 11,
    avatar: 'polina',
    skill: {
      subcategory_id: 37,
      title: 'Питание без диет',
      description:
        'Помогу составить меню на неделю и привыкнуть есть регулярно без подсчёта калорий.',
    },
    wanted_subcategory_ids: [1, 10],
  },
  {
    id: 19,
    name: 'Тимур Галиев',
    email: 'timur.galiev@skillswap.test',
    gender: 'male',
    birth_date: '1993-05-05',
    city_id: 5,
    about: 'Основал небольшую кофейню, рассказываю, как начать своё дело.',
    date_joined: '2026-09-21T21:00:00Z',
    likes_count: 10,
    avatar: 'timur',
    skill: {
      subcategory_id: 8,
      title: 'Первые шаги в своём деле',
      description:
        'Как проверить идею, посчитать расходы и найти первых клиентов без больших вложений.',
    },
    wanted_subcategory_ids: [2, 36],
  },
]
