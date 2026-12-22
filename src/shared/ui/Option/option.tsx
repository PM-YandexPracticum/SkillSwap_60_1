import { useEffect, useRef, useState } from 'react'
import styles from './Option.module.css'

import arrow from './assets/arrow.svg'
import cross from './assets/cross.svg'

export interface OptionProps {
  placeholder: string
  options: readonly string[]
  value: string | null
  onChange: (value: string) => void
  label?: string
  disabled?: boolean
}

function Option({ placeholder, options, value, onChange, label, disabled = false }: OptionProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')

  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearch('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const filteredOptions = options.filter(
    (option) => option.toLowerCase().includes(search.toLowerCase()) && option !== value,
  )

  const toggleDropdown = () => {
    if (disabled) return
    setIsOpen((prev) => !prev)
    setSearch('')
  }

  const handleSelect = (option: string) => {
    onChange(option)
    setIsOpen(false)
    setSearch('')
  }

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      {label && <span className={styles.label}>{label}</span>}
      <div
        className={`${styles.inputWrapper} ${isOpen ? styles.dropdownOpen : ''} ${
          disabled ? styles.disabled : ''
        }`}
      >
        <input
          className={styles.input}
          placeholder={value ?? placeholder}
          value={isOpen ? search : (value ?? '')}
          readOnly={!isOpen}
          disabled={disabled}
          onClick={toggleDropdown}
          onChange={(event) => setSearch(event.target.value)}
        />

        {isOpen && search ? (
          <button
            className={styles.clearButton}
            type="button"
            onClick={() => setSearch('')}
            aria-label="Очистить поиск"
          >
            <img src={cross} alt="" />
          </button>
        ) : (
          <img className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`} src={arrow} alt="" />
        )}
      </div>

      {isOpen && (
        <ul className={styles.options}>
          {filteredOptions.length === 0 ? (
            <li className={styles.emptyOption} aria-disabled="true">
              Ничего не найдено
            </li>
          ) : (
            filteredOptions.map((option) => (
              <li className={styles.option} key={option} onClick={() => handleSelect(option)}>
                {option}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}

export default Option