import { useEffect, useRef, useState } from 'react'
import { Button } from '@/shared/ui/Button'
import styles from './FormUser.module.css'

const MONTHS = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь',
]

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

export interface DateBirthFieldProps {
    value: string
    onChange: (value: string) => void
}

const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    return `${day}.${month}.${date.getFullYear()}`
}

const parseDate = (str: string): Date | null => {
    const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(str)
    if (!match) return null
    const date = new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]))
    return Number.isNaN(date.getTime()) ? null : date
}

export const DateBirthField = ({ value, onChange }: DateBirthFieldProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const initialDate = parseDate(value) ?? new Date(2000, 3, 27)
    const [viewYear, setViewYear] = useState(initialDate.getFullYear())
    const [viewMonth, setViewMonth] = useState(initialDate.getMonth())
    const [draftDate, setDraftDate] = useState<Date | null>(parseDate(value))
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleOutsideClick)
        return () => document.removeEventListener('mousedown', handleOutsideClick)
    }, [])

    const currentYear = new Date().getFullYear()
    const years = Array.from({ length: 100 }, (_, index) => currentYear - index)

    const firstDayWeekday = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate()

    const cells: { date: Date; outside: boolean }[] = []
    for (let i = firstDayWeekday - 1; i >= 0; i -= 1) {
        cells.push({ date: new Date(viewYear, viewMonth - 1, prevMonthDays - i), outside: true })
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
        cells.push({ date: new Date(viewYear, viewMonth, d), outside: false })
    }
    while (cells.length < 35) {
        const nextDay = cells.length - (firstDayWeekday + daysInMonth) + 1
        cells.push({ date: new Date(viewYear, viewMonth + 1, nextDay), outside: true })
    }

    const handleOpen = () => {
        const parsed = parseDate(value)
        setDraftDate(parsed)
        if (parsed) {
            setViewYear(parsed.getFullYear())
            setViewMonth(parsed.getMonth())
        }
        setIsOpen((prev) => !prev)
    }

    const handleConfirm = () => {
        if (draftDate) {
            onChange(formatDate(draftDate))
        }
        setIsOpen(false)
    }

    return (
        <div className={styles.field} ref={containerRef}>
            <span className={styles.label}>Дата рождения</span>
            <button
                type="button"
                className={`${styles.control} ${isOpen ? styles.controlOpen : ''}`}
                onClick={handleOpen}
            >
                <span className={value ? styles.valueText : styles.placeholder}>
                    {value || 'дд.мм.гггг'}
                </span>
                <span className={styles.iconRight} aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="4" width="18" height="17" rx="3" />
                        <path d="M8 2v4M16 2v4M3 9h18" strokeLinecap="round" />
                        <circle cx="8" cy="13" r="1" fill="currentColor" />
                        <circle cx="12" cy="13" r="1" fill="currentColor" />
                        <circle cx="16" cy="13" r="1" fill="currentColor" />
                        <circle cx="8" cy="17" r="1" fill="currentColor" />
                        <circle cx="12" cy="17" r="1" fill="currentColor" />
                    </svg>
                </span>
            </button>

            {isOpen && (
                <div className={styles.calendarPopover}>
                    <div className={styles.calendarHeader}>
                        <select
                            aria-label="Месяц"
                            className={styles.calendarSelect}
                            value={viewMonth}
                            onChange={(e) => setViewMonth(Number(e.target.value))}
                        >
                            {MONTHS.map((monthName, idx) => (
                                <option key={monthName} value={idx}>
                                    {monthName}
                                </option>
                            ))}
                        </select>

                        <select
                            aria-label="Год"
                            className={styles.calendarSelect}
                            value={viewYear}
                            onChange={(e) => setViewYear(Number(e.target.value))}
                        >
                            {years.map((year) => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.weekdays}>
                        {WEEKDAYS.map((day) => (
                            <span key={day}>{day}</span>
                        ))}
                    </div>

                    <div className={styles.daysGrid}>
                        {cells.map(({ date, outside }) => {
                            const isSelected = draftDate && formatDate(date) === formatDate(draftDate)
                            return (
                                <button
                                    key={date.toISOString()}
                                    type="button"
                                    className={[
                                        styles.dayCell,
                                        outside ? styles.dayOutside : '',
                                        isSelected ? styles.daySelected : '',
                                    ]
                                        .filter(Boolean)
                                        .join(' ')}
                                    onClick={() => setDraftDate(date)}
                                >
                                    {date.getDate()}
                                </button>
                            )
                        })}
                    </div>

                    <div className={styles.calendarActions}>
                        <Button
                            variant="secondary"
                            className={styles.calendarBtn}
                            onClick={() => setIsOpen(false)}
                        >
                            Отменить
                        </Button>
                        <Button
                            variant="primary"
                            className={styles.calendarBtn}
                            onClick={handleConfirm}
                        >
                            Выбрать
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}
