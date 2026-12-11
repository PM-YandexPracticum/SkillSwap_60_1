import React, { useState, useId } from 'react'
import styles from './Checkbox.module.css'

type Mode = 'radio' | 'checkbox'

interface Category {
  id: string
  label: string
  value: string
  children?: Category[]
}

export interface CheckboxProps {
  mode: Mode
  items: Category[]
  selected?: string[]
  onSelectionChange?: (ids: string[]) => void
}

export function Checkbox({ mode, items, selected, onSelectionChange }: CheckboxProps) {
  const [internalSelected, setInternalSelected] = useState<string[]>([])
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const groupName = useId()
  const isControlled = selected !== undefined
  const current = isControlled ? selected : internalSelected
  const applySelection = (next: string[]) => {
    if (!isControlled) {
      setInternalSelected(next)
    }
    onSelectionChange?.(next)
  }
  const handleRadio = (id: string) => {
    applySelection([id])
  }
  const handleCheckbox = (id: string) => {
    const next = current.includes(id) 
      ? current.filter((item) => item !== id)
      : [...current, id]
    applySelection(next) 
  }

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }
  const renderItems = (list: Category[], indent = 0): React.ReactNode =>
    list.map((item) => {
      const hasChildren = Array.isArray(item.children) && item.children.length > 0
      const isExpanded = expanded.has(item.id)
      return hasChildren ? (
        <li key={item.id} className={styles.category}>
          <div className={styles.categoryRow} style={{ paddingLeft: indent * 24 }}>
            <label className={styles.label}>
              <input
                type="checkbox"
                className={`${styles.visuallyHidden} ${styles.checkboxInput}`}
                checked={isExpanded}
                onChange={() => toggleExpand(item.id)}
              />
              <span className={styles.marker} aria-hidden="true" />
            </label>

            <span
              className={styles.categoryName}
              role="button"
              aria-expanded={isExpanded}
              onClick={() => toggleExpand(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  toggleExpand(item.id)
                }
              }}
            >
              {item.label}
            </span>

            <span
              className={`${styles.toggle} ${isExpanded ? styles.toggleExpanded : ''}`}
              aria-hidden="true"
              onClick={() => toggleExpand(item.id)}
            ></span>
          </div>

          {isExpanded && (
            <ul className={styles.sublist}>{renderItems(item.children!, indent + 1)}</ul>
          )}
        </li>
      ) : (
        <li key={item.id} className={styles.item}>
          <label className={styles.label} style={{ paddingLeft: indent * 24 }}>
            {mode === 'radio' ? (
              <input
                type="radio"
                name={groupName}
                value={item.id}
                className={`${styles.visuallyHidden} ${styles.checkboxInput}`}
                checked={current.includes(item.id)}
                onChange={() => handleRadio(item.id)}
              />
            ) : (
              <input
                type="checkbox"
                value={item.id}
                className={`${styles.visuallyHidden} ${styles.checkboxInput}`}
                checked={current.includes(item.id)}
                onChange={() => handleCheckbox(item.id)}
              />
            )}
            <span className={styles.marker} aria-hidden="true" />
            <span className={styles.labelText}>{item.label}</span>
          </label>
        </li>
      )
    })

  return <ul className={styles.list}>{renderItems(items)}</ul>
}
