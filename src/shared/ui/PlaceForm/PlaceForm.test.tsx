import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PlaceForm } from '@/shared/ui/PlaceForm'

describe('PlaceForm', () => {
  it('отображает дочерние элементы внутри корневого div', () => {
    const { container } = render(
      <PlaceForm>
        <h2>Заголовок</h2>
        <p>Описание</p>
      </PlaceForm>,
    )

    const root = container.firstElementChild

    expect(root).toBeInstanceOf(HTMLDivElement)
    expect(root?.firstElementChild).toBe(screen.getByRole('heading', { name: 'Заголовок' }))
    expect(root?.lastElementChild).toBe(screen.getByText('Описание'))
  })
})
