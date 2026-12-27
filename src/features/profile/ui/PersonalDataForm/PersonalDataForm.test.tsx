import { render, screen } from '@testing-library/react'
import { PersonalDataForm, type ProfileFormData } from './PersonalDataForm'

const data: ProfileFormData = {
  email: 'user@example.test',
  name: 'Анна',
  birth_date: null,
  gender: null,
  city_id: null,
  about: '',
}

describe('PersonalDataForm', () => {
  it('называет дату рождения и пол их подписями', () => {
    render(<PersonalDataForm data={data} cities={[]} onChange={vi.fn()} onSave={vi.fn()} />)

    expect(screen.getByRole('textbox', { name: 'Дата рождения' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Пол Не указан' })).toBeInTheDocument()
  })
})
