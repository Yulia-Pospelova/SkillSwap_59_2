import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { City } from '@/shared/types'
import { CitySelect } from './CitySelect'

const cities: City[] = [
  { id: 1, name: 'Москва' },
  { id: 2, name: 'Мурманск' },
  { id: 3, name: 'Казань' },
]

const ControlledCitySelect = ({ onCityChange }: { onCityChange: (id: number | null) => void }) => {
  const [cityId, setCityId] = useState<number | null>(null)

  return (
    <>
      <CitySelect
        cities={cities}
        selectedCityId={cityId}
        onCityChange={(id) => {
          setCityId(id)
          onCityChange(id)
        }}
      />
      <button type="button">Дальше</button>
    </>
  )
}

const renderCitySelect = () => {
  const onCityChange = vi.fn()
  render(<ControlledCitySelect onCityChange={onCityChange} />)
  return { onCityChange, input: screen.getByRole('textbox', { name: 'Город' }) }
}

describe('CitySelect с клавиатуры', () => {
  it('стрелки переходят по найденным городам, Enter выбирает город и закрывает список', async () => {
    const user = userEvent.setup()
    const { onCityChange, input } = renderCitySelect()

    await user.click(input)
    await user.keyboard('М')
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('button', { name: 'Москва' })).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('button', { name: 'Мурманск' })).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(onCityChange).toHaveBeenLastCalledWith(2)
    expect(input).toHaveValue('Мурманск')
    expect(input).toHaveFocus()
    expect(input).toHaveAttribute('aria-expanded', 'false')
  })

  it('Esc закрывает список', async () => {
    const user = userEvent.setup()
    const { input } = renderCitySelect()

    await user.click(input)
    expect(input).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    expect(input).toHaveAttribute('aria-expanded', 'false')
    expect(input).toHaveFocus()
  })

  it('уход с поля по Tab закрывает список и не заходит в города', async () => {
    const user = userEvent.setup()
    const { input } = renderCitySelect()

    await user.click(input)
    await user.tab()
    await user.tab()

    expect(screen.getByRole('button', { name: 'Дальше' })).toHaveFocus()
    expect(input).toHaveAttribute('aria-expanded', 'false')
  })
})
