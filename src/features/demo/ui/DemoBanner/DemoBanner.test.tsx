import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DemoBanner } from './DemoBanner'

describe('DemoBanner', () => {
  const reload = vi.fn()

  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.open = true
    })
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.open = false
    })
    vi.stubGlobal('location', { ...window.location, reload })
    localStorage.setItem('skillswap_demo', '{"people":[]}')
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    reload.mockClear()
    localStorage.clear()
  })

  it('отмена в подтверждении не сбрасывает демоданные', async () => {
    const user = userEvent.setup()
    render(<DemoBanner />)

    await user.click(screen.getByRole('button', { name: 'Сбросить демоданные' }))
    await user.click(screen.getByRole('button', { name: 'Отмена' }))

    expect(localStorage.getItem('skillswap_demo')).not.toBeNull()
    expect(reload).not.toHaveBeenCalled()
  })

  it('сбрасывает демоданные только после подтверждения', async () => {
    const user = userEvent.setup()
    render(<DemoBanner />)

    await user.click(screen.getByRole('button', { name: 'Сбросить демоданные' }))
    await user.click(screen.getByRole('button', { name: 'Сбросить' }))

    expect(localStorage.getItem('skillswap_demo')).toBeNull()
    expect(reload).toHaveBeenCalled()
  })
})
