import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { RegisterInput } from '@/shared/types'

const DEMO_EMAIL = 'demo@skillswap.test'

const loadApi = async () => {
  vi.resetModules()
  return import('@/api')
}

const registerInput: RegisterInput = {
  email: 'new.person@skillswap.test',
  password: 'Secret123',
  name: 'Новый человек',
  birth_date: '2000-01-01',
  gender: 'female',
  city_id: 1,
  about: '',
  wanted_subcategory_ids: [9],
  teach_subcategory_id: 23,
  skill_title: 'Фото на телефон',
  skill_description: 'Покажу основы.',
}

describe('деморежим', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it('не обращается к командному серверу', async () => {
    const api = await loadApi()

    await api.getCities()
    await api.getCategories()
    await api.getSubcategories()
    await api.fetchUsers()
    await api.fetchUserById(2)
    await api.loginUser({ email: DEMO_EMAIL, password: '' })
    await api.getMe()
    await api.setFavorite(3, true)
    await api.getFavorites()
    await api.offerExchange(3)
    await api.getNotifications()
    await api.markAllNotificationsRead()
    await api.clearReadNotifications()
    await api.updateMe({ about: 'Новое о себе' })
    await api.logoutUser()
    await api.registerUser(registerInput)

    expect(fetch).not.toHaveBeenCalled()
  })

  it('сохраняет сердечко, обмен и правку профиля после перезагрузки страницы', async () => {
    const before = await loadApi()
    await before.loginUser({ email: DEMO_EMAIL, password: '' })
    await before.setFavorite(5, true)
    await before.offerExchange(5)
    await before.updateMe({ name: 'Новое имя' })

    const after = await loadApi()
    const users = await after.fetchUsers()
    const detail = await after.fetchUserById(5)
    const me = await after.getMe()

    expect(users.find((user) => user.id === 5)?.is_liked).toBe(true)
    expect(detail.exchange_offered).toBe(true)
    expect(me.name).toBe('Новое имя')
  })

  it('регистрирует человека в браузере и не сохраняет пароль', async () => {
    const before = await loadApi()
    const { user } = await before.registerUser(registerInput)

    const after = await loadApi()
    const users = await after.fetchUsers()

    expect(users.some((card) => card.id === user.id)).toBe(true)
    expect(JSON.stringify({ ...localStorage })).not.toContain(registerInput.password)
  })

  it('показывает в каталоге только вымышленных людей, без демопользователя', async () => {
    const api = await loadApi()
    const { user: demoUser } = await api.loginUser({ email: DEMO_EMAIL, password: '' })

    const users = await api.fetchUsers()

    expect(users).toHaveLength(18)
    expect(users.some((user) => user.id === demoUser.id)).toBe(false)
  })

  it('не входит с почтой, которой нет в демоданных', async () => {
    const api = await loadApi()

    await expect(
      api.loginUser({ email: 'nobody@skillswap.test', password: 'Secret123' }),
    ).rejects.toThrow('Неверная почта или пароль')
  })

  it('сброс возвращает исходные данные', async () => {
    const api = await loadApi()
    await api.loginUser({ email: DEMO_EMAIL, password: '' })
    await api.setFavorite(5, true)

    api.resetDemoData()

    const favorites = await api.getFavorites()
    expect(favorites.map((user) => user.id)).toEqual([2, 8])
  })

  it('с настройкой VITE_DEMO_MODE=false обращается к командному серверу', async () => {
    vi.stubEnv('VITE_DEMO_MODE', 'false')
    vi.mocked(fetch).mockResolvedValue(new Response('[]', { status: 200 }))
    const api = await loadApi()

    await api.getCities()

    expect(fetch).toHaveBeenCalledWith(
      'https://beluza.pythonanywhere.com/api/cities/',
      expect.anything(),
    )
  })
})
