import type { Notification } from '@/shared/types'
import { DEMO_ACCOUNT_ID, people, type DemoPerson } from './data/people'

const STORAGE_KEY = 'skillswap_demo'

export interface DemoState {
  people: DemoPerson[]
  likes: Record<number, number[]>
  exchanges: Record<number, number[]>
  notifications: Record<number, Notification[]>
}

const createInitialState = (): DemoState => ({
  people: structuredClone(people),
  likes: { [DEMO_ACCOUNT_ID]: [2, 8] },
  exchanges: {},
  notifications: {
    [DEMO_ACCOUNT_ID]: [
      {
        id: 1,
        type: 'exchange_offered',
        message: 'Мария Павлова предлагает вам обмен',
        target_user_id: 8,
        exchange_request_id: 1,
        created_at: '2026-12-20T10:00:00Z',
        read_at: null,
        is_read: false,
      },
      {
        id: 2,
        type: 'exchange_offered',
        message: 'Игорь Лебедев предлагает вам обмен',
        target_user_id: 3,
        exchange_request_id: 2,
        created_at: '2026-12-18T15:30:00Z',
        read_at: '2026-12-18T16:00:00Z',
        is_read: true,
      },
    ],
  },
})

export const loadDemoState = (): DemoState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? (JSON.parse(saved) as DemoState) : createInitialState()
  } catch {
    return createInitialState()
  }
}

export const saveDemoState = (state: DemoState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    return
  }
}

export const resetDemoState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    return
  }
}
