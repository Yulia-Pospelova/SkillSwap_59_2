import { configureStore } from '@reduxjs/toolkit'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import authReducer from '@/features/auth/model/authSlice'
import { ROUTES } from '@/shared/lib/constants'
import LoginPage from './index'

describe('LoginPage в деморежиме', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal('fetch', vi.fn())
  })

  it('входит как демопользователь без регистрации и без запроса к серверу', async () => {
    const user = userEvent.setup()
    const store = configureStore({ reducer: { auth: authReducer } })
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[ROUTES.LOGIN]}>
          <Routes>
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.HOME} element={<h1>Каталог</h1>} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )

    await user.click(screen.getByRole('button', { name: /Войти как демопользователь/ }))

    expect(await screen.findByRole('heading', { name: 'Каталог' })).toBeInTheDocument()
    expect(store.getState().auth.user?.email).toBe('demo@skillswap.test')
    expect(fetch).not.toHaveBeenCalled()
  })
})
