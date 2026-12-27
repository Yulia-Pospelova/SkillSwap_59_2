import {
  forwardRef,
  useState,
  useRef,
  useEffect,
  useId,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react'
import { ArrowDownIcon } from '../icons/ArrowDownIcon'
import styles from './Select.module.css'

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
  name?: string
  labelId?: string
  isError?: boolean
}

export const Select = forwardRef<HTMLDivElement, SelectProps>(function Select(
  {
    options,
    value,
    onChange,
    placeholder = 'Не указано',
    disabled = false,
    name,
    labelId,
    isError = false,
    className,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const selectRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<(HTMLLIElement | null)[]>([])
  const triggerId = useId()

  const currentOption = options.find((opt) => opt.value === value)
  const displayText = currentOption ? currentOption.label : placeholder
  const isPlaceholder = !currentOption
  const selectedIndex = options.findIndex((opt) => opt.value === value)
  const lastIndex = options.length - 1

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setActiveIndex(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isOpen && activeIndex !== null) {
      optionRefs.current[activeIndex]?.focus()
    }
  }, [isOpen, activeIndex])

  const close = () => {
    setIsOpen(false)
    setActiveIndex(null)
  }

  const openWithKeyboard = (fallbackIndex: number) => {
    setIsOpen(true)
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : fallbackIndex)
  }

  const handleOptionClick = (optionValue: string) => {
    if (disabled) return
    onChange(optionValue)
    close()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return

    if (event.key === 'Escape') {
      close()
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (isOpen) {
        close()
      } else {
        openWithKeyboard(0)
      }
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      openWithKeyboard(event.key === 'ArrowDown' ? 0 : lastIndex)
    }
  }

  const handleOptionKeyDown = (event: KeyboardEvent<HTMLLIElement>, index: number) => {
    const nextIndex: Record<string, number> = {
      ArrowDown: Math.min(index + 1, lastIndex),
      ArrowUp: Math.max(index - 1, 0),
      Home: 0,
      End: lastIndex,
    }

    if (event.key in nextIndex) {
      event.preventDefault()
      setActiveIndex(nextIndex[event.key])
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleOptionClick(options[index].value)
      triggerRef.current?.focus()
      return
    }

    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      triggerRef.current?.focus()
      return
    }

    if (event.key === 'Tab') {
      close()
    }
  }

  const rootClassName = [
    styles.select,
    disabled ? styles.disabled : '',
    isOpen ? styles.open : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={(node) => {
        ;(selectRef as React.MutableRefObject<HTMLDivElement | null>).current = node
        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ref.current = node
        }
      }}
      className={rootClassName}
      {...props}
    >
      <button
        ref={triggerRef}
        id={labelId ? triggerId : undefined}
        type="button"
        className={isError ? `${styles.trigger} ${styles.triggerError}` : styles.trigger}
        onClick={() => {
          if (disabled) return
          if (isOpen) {
            close()
          } else {
            setIsOpen(true)
          }
        }}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-disabled={disabled}
        aria-labelledby={labelId ? `${labelId} ${triggerId}` : undefined}
        aria-invalid={isError || undefined}
        aria-describedby={ariaDescribedBy}
      >
        <span className={`${styles.value} ${isPlaceholder ? styles.placeholder : ''}`}>
          {displayText}
        </span>

        <span className={styles.arrow} aria-hidden="true">
          <ArrowDownIcon size={24} />
        </span>
      </button>

      {isOpen && !disabled && (
        <ul className={styles.dropdown} role="listbox" aria-labelledby={labelId}>
          {options.map((option, index) => (
            <li
              key={option.value}
              ref={(node) => {
                optionRefs.current[index] = node
              }}
              className={`${styles.option} ${option.value === value ? styles.selected : ''}`}
              onClick={() => handleOptionClick(option.value)}
              onKeyDown={(event) => handleOptionKeyDown(event, index)}
              role="option"
              aria-selected={option.value === value}
              tabIndex={-1}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      {name && <input type="hidden" name={name} value={value} />}
    </div>
  )
})
