import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Input, type InputProps } from './Input'

const renderInput = (props: Partial<InputProps> = {}) => {
  render(<Input label="Поле" value="" onChange={vi.fn()} {...props} />)
  return screen.getByLabelText(props.label ?? 'Поле')
}

describe('Input', () => {
  it('отображает переданное значение', () => {
    expect(renderInput({ value: 'Анна' })).toHaveValue('Анна')
  })

  it('вызывает onChange при изменении значения', () => {
    const onChange = vi.fn()
    fireEvent.change(renderInput({ onChange }), { target: { value: 'Анна' } })
    expect(onChange).toHaveBeenCalledWith('Анна')
  })

  it('отображает сообщение об ошибке', () => {
    const input = renderInput({ error: 'Введите email' })
    expect(screen.getByText('Введите email')).toBeInTheDocument()
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  it('отображает подсказку', () => {
    renderInput({ helperText: 'Минимум 8 символов' })
    expect(screen.getByText('Минимум 8 символов')).toBeInTheDocument()
  })

  it('поддерживает отключённое состояние', () => {
    expect(renderInput({ disabled: true })).toBeDisabled()
  })

  it.each(['text', 'email', 'password', 'search'] as const)(
    'поддерживает тип поля %s',
    (type) => {
      expect(renderInput({ type })).toHaveAttribute('type', type)
    },
  )

  it('показывает и скрывает пароль', () => {
    const input = renderInput({ type: 'password', value: '12345678' })
    expect(input).toHaveAttribute('type', 'password')
    fireEvent.click(screen.getByRole('button', { name: 'Показать пароль' }))
    expect(input).toHaveAttribute('type', 'text')
    fireEvent.click(screen.getByRole('button', { name: 'Скрыть пароль' }))
    expect(input).toHaveAttribute('type', 'password')
  })
})
