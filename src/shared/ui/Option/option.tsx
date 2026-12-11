
import { useState } from 'react'
import styles from './Option.module.css'

import arrow from './assets/arrow.svg'
import cross from './assets/cross.svg'

export interface OptionProps {
  placeholder: string
  options: string[]
}

function Option({ placeholder, options }: OptionProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const filteredOptions = options.filter(
    (option) =>
      option.toLowerCase().includes(search.toLowerCase()) &&
      option !== selectedOption
  )

  const toggleDropdown = () => {
    setIsOpen(!isOpen)
    setSearch('')
  }

  const handleSelect = (option: string) => {
    setSelectedOption(option)
    setIsOpen(false)
    setSearch('')
  }

  return (
    <div className={styles.dropdown}>
      <div className={styles.inputWrapper}>
        <input
          className={styles.input}
          placeholder={placeholder}
          value={selectedOption ?? ''}
          readOnly
          onClick={toggleDropdown}
        />

        <img
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}
          src={arrow}
          alt=""
        />
      </div>

      {isOpen && (
        <>
          <div className={styles.searchWrapper}>
            <input
              className={styles.search}
              placeholder="Поиск..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                className={styles.clearButton}
                type="button"
                onClick={() => setSearch('')}
                aria-label="Очистить поиск"
              >
                <img src={cross} alt="" />
              </button>
            )}
          </div>

          <ul className={styles.options}>
            {filteredOptions.map((option) => (
              <li
                className={styles.option}
                key={option}
                onClick={() => handleSelect(option)}
              >
                {option}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default Option
