import { useState, useRef, useEffect, useId, type FocusEvent, type KeyboardEvent } from 'react'
import type { City } from '@/shared/types'
import { Input } from '@/shared/ui/Input/Input'
import { Button } from '@/shared/ui/Button/Button'
import { ArrowDownIcon, CloseIcon } from '@/shared/ui/icons'
import styles from './CitySelect.module.css'

type CitySelectProps = {
  cities: City[]
  selectedCityId: number | null
  onCityChange: (cityId: number | null) => void
  isError?: boolean
  'aria-describedby'?: string
}

export const CitySelect = ({
  cities,
  selectedCityId,
  onCityChange,
  isError = false,
  'aria-describedby': ariaDescribedBy,
}: CitySelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')

  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const isQuietFocusRef = useRef(false)

  const listId = useId()

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false)
        setQuery('')
        setActiveIndex(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const selectedCity = cities.find((city) => city.id === selectedCityId)

  const visibleCities = cities.filter((city) =>
    city.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  const handleSearch = (value: string) => {
    setQuery(value)

    if (selectedCityId !== null) {
      onCityChange(null)
    }
  }

  useEffect(() => {
    if (isOpen && activeIndex !== null) {
      optionRefs.current[activeIndex]?.focus()
    }
  }, [isOpen, activeIndex])

  const close = () => {
    setIsOpen(false)
    setQuery('')
    setActiveIndex(null)
  }

  const focusInputWithoutOpening = () => {
    isQuietFocusRef.current = true
    inputRef.current?.focus()
    isQuietFocusRef.current = false
  }

  const handleCitySelect = (city: City) => {
    onCityChange(city.id)
    close()
  }

  const handleClear = () => {
    onCityChange(null)
    setQuery('')
    inputRef.current?.focus()
  }

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && visibleCities.length > 0) {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex(0)
    }

    if (event.key === 'Escape' && isOpen) {
      event.preventDefault()
      close()
    }
  }

  const handleOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = visibleCities.length - 1
    const nextIndex: Record<string, number> = {
      ArrowDown: Math.min(index + 1, lastIndex),
      ArrowUp: index - 1,
      Home: 0,
      End: lastIndex,
    }

    if (event.key in nextIndex) {
      event.preventDefault()
      if (nextIndex[event.key] < 0) {
        setActiveIndex(null)
        focusInputWithoutOpening()
      } else {
        setActiveIndex(nextIndex[event.key])
      }
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleCitySelect(visibleCities[index])
      focusInputWithoutOpening()
      return
    }

    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      focusInputWithoutOpening()
    }
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget

    if (nextFocused instanceof Node && !containerRef.current?.contains(nextFocused)) {
      close()
    }
  }

  const handleOpen = () => {
    if (isQuietFocusRef.current) return

    setIsOpen(true)
    inputRef.current?.focus()

    if (!isOpen && selectedCityId !== null) {
      inputRef.current?.select()
    }
  }

  return (
    <div
      ref={containerRef}
      className={`${styles.citySelect} ${isOpen ? styles.open : ''}`}
      onBlur={handleBlur}
    >
      <div className={styles.inputWrapper}>
        <Input
          ref={inputRef}
          label="Город"
          value={selectedCity?.name ?? query}
          placeholder="Не указан"
          onFocus={handleOpen}
          onClick={handleOpen}
          onChange={(event) => handleSearch(event.target.value)}
          onKeyDown={handleInputKeyDown}
          aria-expanded={isOpen}
          aria-controls={isOpen ? listId : undefined}
          isError={isError}
          aria-describedby={ariaDescribedBy}
          autoComplete="off"
          spellCheck={false}
        />

        <Button
          type="button"
          variant="text"
          className={styles.actionButton}
          iconRight={isOpen ? <CloseIcon /> : <ArrowDownIcon />}
          onClick={isOpen ? handleClear : handleOpen}
          aria-label={isOpen ? 'Очистить город' : 'Открыть список городов'}
        />
      </div>

      {isOpen && (
        <ul className={styles.cityList} id={listId} tabIndex={-1}>
          {visibleCities.length > 0 ? (
            visibleCities.map((city, index) => (
              <li key={city.id}>
                <button
                  ref={(node) => {
                    optionRefs.current[index] = node
                  }}
                  className={styles.cityOption}
                  type="button"
                  tabIndex={-1}
                  onClick={() => handleCitySelect(city)}
                  onKeyDown={(event) => handleOptionKeyDown(event, index)}
                >
                  {city.name}
                </button>
              </li>
            ))
          ) : (
            <li className={styles.emptyMessage}>Город не найден</li>
          )}
        </ul>
      )}
    </div>
  )
}
