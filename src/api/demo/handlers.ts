import type {
  Category,
  City,
  CurrentUser,
  Notification,
  Subcategory,
  UserBase,
  UserCard,
  UserDetail,
} from '@/shared/types'
import categoriesData from './data/categories.json'
import citiesData from './data/cities.json'
import { DEMO_ACCOUNT_ID, type DemoPerson } from './data/people'
import { loadDemoState, saveDemoState, type DemoState } from './storage'

const categories = categoriesData as Category[]
const cities = citiesData as City[]
const subcategories = categories.flatMap((category) =>
  category.subcategories.map((subcategory) => ({
    ...subcategory,
    category_id: category.id,
    category_name: category.name,
    color: category.color,
  })),
)

const TOKEN_PREFIX = 'demo-'

const fail = (statusCode: number, message: string): never => {
  throw Object.assign(new Error(message), { statusCode })
}

const getSubcategory = (id: number): Subcategory =>
  subcategories.find((subcategory) => subcategory.id === id) ?? fail(400, 'Подкатегория не найдена')

const getAge = (birthDate: string): number | null => {
  const birth = new Date(birthDate)
  if (Number.isNaN(birth.getTime())) return null
  const now = new Date()
  const hadBirthday =
    now.getMonth() > birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate())
  return now.getFullYear() - birth.getFullYear() - (hadBirthday ? 0 : 1)
}

const getAvatarUrl = (person: DemoPerson): string | null =>
  person.avatar ? `${import.meta.env.BASE_URL}demo/avatars/${person.avatar}.svg` : null

const getLikesCount = (state: DemoState, person: DemoPerson): number =>
  person.likes_count +
  Object.values(state.likes).filter((likedIds) => likedIds.includes(person.id)).length

const isLiked = (state: DemoState, accountId: number | null, personId: number): boolean =>
  accountId !== null && (state.likes[accountId] ?? []).includes(personId)

const toBase = (person: DemoPerson): UserBase => ({
  id: person.id,
  name: person.name,
  age: getAge(person.birth_date),
  gender: person.gender,
  city: cities.find((city) => city.id === person.city_id)?.name ?? null,
  about: person.about,
  avatar_url: getAvatarUrl(person),
  wanted_subcategories: person.wanted_subcategory_ids.map(getSubcategory),
})

const toCard = (state: DemoState, accountId: number | null, person: DemoPerson): UserCard => {
  const skillSubcategory = getSubcategory(person.skill.subcategory_id)
  return {
    ...toBase(person),
    city_id: person.city_id,
    date_joined: person.date_joined,
    wanted_subcategories: person.wanted_subcategory_ids.map((id) => {
      const subcategory = getSubcategory(id)
      return {
        id,
        name: subcategory.name,
        category_id: subcategory.category_id,
        color: subcategory.color,
      }
    }),
    skill_offer: {
      title: person.skill.title,
      subcategory_id: skillSubcategory.id,
      category_id: skillSubcategory.category_id,
      color: skillSubcategory.color,
    },
    likes_count: getLikesCount(state, person),
    is_liked: isLiked(state, accountId, person.id),
  }
}

const toDetail = (state: DemoState, accountId: number | null, person: DemoPerson): UserDetail => {
  const skillSubcategory = getSubcategory(person.skill.subcategory_id)
  return {
    ...toBase(person),
    skill_offer: {
      title: person.skill.title,
      description: person.skill.description,
      subcategory: skillSubcategory,
      color: skillSubcategory.color,
      images: [],
    },
    likes_count: getLikesCount(state, person),
    is_liked: isLiked(state, accountId, person.id),
    exchange_offered: accountId !== null && (state.exchanges[accountId] ?? []).includes(person.id),
  }
}

const hasUnread = (state: DemoState, accountId: number): boolean =>
  (state.notifications[accountId] ?? []).some((notification) => !notification.is_read)

const toCurrentUser = (state: DemoState, person: DemoPerson): CurrentUser => ({
  ...toBase(person),
  email: person.email,
  birth_date: person.birth_date,
  city_id: person.city_id,
  has_unread_notifications: hasUnread(state, person.id),
})

const findPerson = (state: DemoState, id: number): DemoPerson =>
  state.people.find((person) => person.id === id) ?? fail(404, 'Пользователь не найден')

const findByEmail = (state: DemoState, email: string): DemoPerson | undefined =>
  state.people.find((person) => person.email.toLowerCase() === email.trim().toLowerCase())

const getAccountId = (state: DemoState, token: string | null): number | null => {
  if (!token?.startsWith(TOKEN_PREFIX)) return null
  const id = Number(token.slice(TOKEN_PREFIX.length))
  return state.people.some((person) => person.id === id) ? id : null
}

const requireAccount = (state: DemoState, token: string | null): DemoPerson => {
  const accountId = getAccountId(state, token)
  return accountId === null ? fail(401, 'Войдите, чтобы продолжить') : findPerson(state, accountId)
}

const readJson = <T>(options: RequestInit): T =>
  typeof options.body === 'string' ? (JSON.parse(options.body) as T) : ({} as T)

const readForm = (options: RequestInit): FormData =>
  options.body instanceof FormData ? options.body : new FormData()

const nextId = (items: { id: number }[]): number =>
  items.reduce((max, item) => Math.max(max, item.id), 0) + 1

const register = (state: DemoState, form: FormData) => {
  const email = String(form.get('email') ?? '')
  if (findByEmail(state, email)) fail(400, 'Пользователь с такой почтой уже зарегистрирован')

  const gender = form.get('gender')
  const person: DemoPerson = {
    id: nextId(state.people),
    name: String(form.get('name') ?? ''),
    email: email.trim(),
    gender: gender === 'male' || gender === 'female' ? gender : null,
    birth_date: String(form.get('birth_date') ?? ''),
    city_id: Number(form.get('city_id')),
    about: String(form.get('about') ?? ''),
    date_joined: new Date().toISOString(),
    likes_count: 0,
    avatar: '',
    skill: {
      subcategory_id: Number(form.get('teach_subcategory_id')),
      title: String(form.get('skill_title') ?? ''),
      description: String(form.get('skill_description') ?? ''),
    },
    wanted_subcategory_ids: form.getAll('wanted_subcategory_ids').map(Number),
  }
  state.people.push(person)
  return person
}

const updateProfile = (person: DemoPerson, data: Record<string, unknown>) => {
  if (typeof data.name === 'string') person.name = data.name
  if (typeof data.email === 'string') person.email = data.email.trim()
  if (typeof data.about === 'string') person.about = data.about
  if (typeof data.birth_date === 'string') person.birth_date = data.birth_date
  if (typeof data.city_id === 'number') person.city_id = data.city_id
  if (data.gender === 'male' || data.gender === 'female' || data.gender === null) {
    person.gender = data.gender
  }
}

const offerExchange = (state: DemoState, account: DemoPerson, targetId: number) => {
  const target = findPerson(state, targetId)
  const offered = state.exchanges[account.id] ?? []
  const requestId = nextId(Object.values(state.notifications).flat())
  if (!offered.includes(target.id)) {
    state.exchanges[account.id] = [...offered, target.id]
    const targetNotifications = state.notifications[target.id] ?? []
    const notification: Notification = {
      id: requestId,
      type: 'exchange_offered',
      message: `${account.name} предлагает вам обмен`,
      target_user_id: account.id,
      exchange_request_id: requestId,
      created_at: new Date().toISOString(),
      read_at: null,
      is_read: false,
    }
    state.notifications[target.id] = [notification, ...targetNotifications]
  }
  return {
    exchange_request_id: requestId,
    target_user_id: target.id,
    exchange_offered: true,
    notification: null,
    has_unread_notifications: hasUnread(state, account.id),
  }
}

const route = (
  state: DemoState,
  method: string,
  path: string,
  options: RequestInit,
  token: string | null,
): { body: unknown; changed?: boolean } => {
  const accountId = getAccountId(state, token)

  if (method === 'GET' && path === 'cities') return { body: cities }
  if (method === 'GET' && path === 'categories') return { body: categories }
  if (method === 'GET' && path === 'subcategories') return { body: subcategories }

  if (method === 'GET' && path === 'users') {
    return {
      body: state.people
        .filter((person) => person.id !== DEMO_ACCOUNT_ID)
        .map((person) => toCard(state, accountId, person)),
    }
  }

  const userMatch = path.match(/^users\/(\d+)$/)
  if (method === 'GET' && userMatch) {
    return { body: toDetail(state, accountId, findPerson(state, Number(userMatch[1]))) }
  }

  if (method === 'POST' && path === 'auth/login') {
    const { email } = readJson<{ email?: string }>(options)
    const person = findByEmail(state, email ?? '') ?? fail(400, 'Неверная почта или пароль')
    return { body: { token: `${TOKEN_PREFIX}${person.id}`, user: toCurrentUser(state, person) } }
  }

  if (method === 'POST' && path === 'auth/register') {
    const person = register(state, readForm(options))
    return {
      body: { token: `${TOKEN_PREFIX}${person.id}`, user: toCurrentUser(state, person) },
      changed: true,
    }
  }

  if (method === 'POST' && path === 'auth/logout') return { body: undefined }

  const account = requireAccount(state, token)

  if (method === 'GET' && path === 'me') return { body: toCurrentUser(state, account) }

  if (method === 'PATCH' && path === 'me') {
    if (options.body instanceof FormData) fail(400, 'В демоверсии фото не меняется')
    const data = readJson<Record<string, unknown>>(options)
    if (typeof data.email === 'string') {
      const owner = findByEmail(state, data.email)
      if (owner && owner.id !== account.id) {
        fail(400, 'Пользователь с такой почтой уже зарегистрирован')
      }
    }
    updateProfile(account, data)
    return { body: toCurrentUser(state, account), changed: true }
  }

  if (method === 'GET' && path === 'favorites') {
    const likedIds = state.likes[account.id] ?? []
    return {
      body: state.people
        .filter((person) => likedIds.includes(person.id))
        .map((person) => toCard(state, account.id, person)),
    }
  }

  const favoriteMatch = path.match(/^favorites\/(\d+)$/)
  if (method === 'PUT' && favoriteMatch) {
    const target = findPerson(state, Number(favoriteMatch[1]))
    const { is_favorite } = readJson<{ is_favorite?: boolean }>(options)
    const likedIds = (state.likes[account.id] ?? []).filter((id) => id !== target.id)
    state.likes[account.id] = is_favorite ? [...likedIds, target.id] : likedIds
    return {
      body: {
        target_user_id: target.id,
        is_favorite: Boolean(is_favorite),
        likes_count: getLikesCount(state, target),
      },
      changed: true,
    }
  }

  if (method === 'POST' && path === 'exchange-requests') {
    const { target_user_id } = readJson<{ target_user_id?: number }>(options)
    return { body: offerExchange(state, account, Number(target_user_id)), changed: true }
  }

  if (method === 'GET' && path === 'notifications') {
    return {
      body: {
        items: state.notifications[account.id] ?? [],
        has_unread_notifications: hasUnread(state, account.id),
      },
    }
  }

  if (method === 'POST' && path === 'notifications/read-all') {
    const readAt = new Date().toISOString()
    state.notifications[account.id] = (state.notifications[account.id] ?? []).map((notification) =>
      notification.is_read ? notification : { ...notification, is_read: true, read_at: readAt },
    )
    return { body: undefined, changed: true }
  }

  if (method === 'POST' && path === 'notifications/clear') {
    state.notifications[account.id] = (state.notifications[account.id] ?? []).filter(
      (notification) => !notification.is_read,
    )
    return { body: undefined, changed: true }
  }

  return fail(404, 'В демоверсии это действие недоступно')
}

export const demoRequest = async <T>(
  path: string,
  options: RequestInit,
  token: string | null,
): Promise<T> => {
  const state = loadDemoState()
  const method = (options.method ?? 'GET').toUpperCase()
  const result = route(state, method, path.replace(/\/$/, ''), options, token)
  if (result.changed) saveDemoState(state)
  return structuredClone(result.body) as T
}
