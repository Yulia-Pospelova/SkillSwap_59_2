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

  it('меняет выбранную дату при смене месяца и года в календаре', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<BirthDatePicker value="2000-12-05" onChange={onChange} />)

    const input = screen.getByPlaceholderText('дд.мм.гггг')
    await user.click(input)
    await user.click(screen.getByRole('button', { name: '2000' }))
    await user.click(screen.getByRole('button', { name: '1996' }))
    expect(input).toHaveValue('05.12.1996')

    await user.click(screen.getByRole('button', { name: 'декабрь' }))
    await user.click(screen.getByRole('button', { name: 'март' }))
    expect(input).toHaveValue('05.03.1996')

    await user.click(screen.getByRole('button', { name: 'Выбрать' }))
    expect(onChange).toHaveBeenLastCalledWith('1996-03-05')
  })
})
