import { useEffect, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { ru } from 'date-fns/locale'
import 'react-day-picker/style.css'
import styles from './Calendar.module.css'
import { Button } from '../Button'

export interface CalendarProps {
  value?: Date
  defaultMonth?: Date
  onChange?: (date: Date | undefined) => void
  onCancel?: () => void
}

export const Calendar = ({
  value,
  defaultMonth,
  onChange,
  onCancel,
}: CalendarProps) => {
  const [draftDate, setDraftDate] = useState<Date | undefined>(value)

  useEffect(() => {
    setDraftDate(value)
  }, [value])

  const currentYear = new Date().getFullYear()

  const handleConfirm = () => {
    onChange?.(draftDate)
  }

  const handleCancel = () => {
    setDraftDate(value)
    onCancel?.()
  }

  return (
    <div className={styles.wrapper}>
      <DayPicker
        mode="single"
        locale={ru}
        selected={draftDate}
        onSelect={setDraftDate}
        defaultMonth={defaultMonth ?? value ?? new Date(2000, 3, 27)}
        captionLayout="dropdown"
        startMonth={new Date(1920, 0)}
        endMonth={new Date(currentYear, 11)}
        showOutsideDays
        fixedWeeks
      />

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={handleCancel}>
          Отменить
        </Button>
        <Button type="button" onClick={handleConfirm}>
          Выбрать
        </Button>
      </div>
    </div>
  )
}