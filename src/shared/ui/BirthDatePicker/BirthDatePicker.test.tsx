import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BirthDatePicker } from './BirthDatePicker'

describe('BirthDatePicker', () => {
  it('сохраняет дату, введённую вручную в формате дд.мм.гггг', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <>
        <label htmlFor="birth-date">Дата рождения</label>
        <BirthDatePicker id="birth-date" value="" onChange={onChange} />
      </>,
    )

    const input = screen.getByRole('textbox', { name: 'Дата рождения' })
    await user.type(input, '15.03.1990')
    await user.tab()

    expect(onChange).toHaveBeenLastCalledWith('1990-03-15')
  })

  it('ставит точки сама, когда вводят только цифры', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<BirthDatePicker value="" onChange={onChange} />)

    const input = screen.getByPlaceholderText('дд.мм.гггг')
    await user.type(input, '1503')
    expect(input).toHaveValue('15.03')

    await user.type(input, '1990')
    expect(input).toHaveValue('15.03.1990')
    expect(onChange).toHaveBeenLastCalledWith('1990-03-15')
  })

  it('не сохраняет неполную дату', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<BirthDatePicker value="" onChange={onChange} />)

    await user.type(screen.getByPlaceholderText('дд.мм.гггг'), '15.03.19')

    expect(onChange).not.toHaveBeenCalledWith(expect.stringMatching(/\d/))
  })
})
