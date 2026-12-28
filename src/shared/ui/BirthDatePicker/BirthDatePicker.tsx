import React, { useEffect, useRef, useState, useMemo } from 'react'
import DatePicker, { registerLocale, CalendarContainer } from 'react-datepicker'
import { ru } from 'date-fns/locale/ru'
import {
  format,
  parseISO,
  isValid,
  getMonth,
  getYear,
  getDate,
  getDaysInMonth,
  min,
  setDate,
  setMonth,
  setYear,
  startOfMonth,
} from 'date-fns'
import { CalendarIcon } from '../icons/CalendarIcon'
import { ArrowDownIcon } from '../icons/ArrowDownIcon'
import { Button } from '../Button/Button'

import 'react-datepicker/dist/react-datepicker.css'
import styles from './BirthDatePicker.module.css'

registerLocale('ru', ru)

const MONTHS = Array.from({ length: 12 }, (_, i) =>
  ru.localize.month(i as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11),
)

const FULL_DATE_PATTERN = /^\d{2}\.\d{2}\.\d{4}$/

const addDateDots = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 8)
  const day = digits.slice(0, 2)
  const month = digits.length > 2 ? `.${digits.slice(2, 4)}` : ''
  const year = digits.length > 4 ? `.${digits.slice(4)}` : ''
  return `${day}${month}${year}`
}

const CURRENT_YEAR = getYear(new Date())
const YEARS = Array.from({ length: CURRENT_YEAR - 1920 + 1 }, (_, i) => CURRENT_YEAR - i)

export type BirthDatePickerProps = {
  value: string // '' or YYYY-MM-DD
  onChange: (value: string) => void
  id?: string
  isError?: boolean
  'aria-describedby'?: string
}

export const BirthDatePicker: React.FC<BirthDatePickerProps> = ({
  id,
  value,
  onChange,
  isError = false,
  'aria-describedby': ariaDescribedBy,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<'month' | 'year' | null>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  const committedDate = useMemo(() => {
    const parsedDate = value ? parseISO(value) : null
    return parsedDate && isValid(parsedDate) ? parsedDate : null
  }, [value])

  const [tempDate, setTempDate] = useState<Date | null>(committedDate)

  useEffect(() => {
    setTempDate(committedDate)
  }, [committedDate])

  useEffect(() => {
    if (!openDropdown) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setOpenDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [openDropdown])

  const handleDateChange = (date: Date | null, event?: React.SyntheticEvent) => {
    setTempDate(date)
    if (!date) {
      onChange('')
      return
    }

    const typedValue = event?.target instanceof HTMLInputElement ? event.target.value : ''
    if (FULL_DATE_PATTERN.test(typedValue)) {
      onChange(format(date, 'yyyy-MM-dd'))
    }
  }

  const changeTempDate = (update: (date: Date) => Date) => {
    setTempDate((prev) => {
      if (!prev) return prev
      const month = update(startOfMonth(prev))
      const day = Math.min(getDate(prev), getDaysInMonth(month))
      return min([setDate(month, day), new Date()])
    })
  }

  const handleOpen = () => {
    setTempDate(committedDate)
    setOpenDropdown(null)
    setIsOpen(true)
  }

  const handleCancel = () => {
    setTempDate(committedDate)
    setOpenDropdown(null)
    setIsOpen(false)
  }

  const handleConfirm = () => {
    onChange(tempDate ? format(tempDate, 'yyyy-MM-dd') : '')
    setOpenDropdown(null)
    setIsOpen(false)
  }

  return (
    <div className={styles.wrapper}>
      <DatePicker
        id={id}
        customInput={<input type="text" inputMode="numeric" />}
        open={isOpen}
        onInputClick={handleOpen}
        onClickOutside={handleCancel}
        selected={tempDate}
        onChange={handleDateChange}
        onChangeRaw={(event) => {
          if (event?.target instanceof HTMLInputElement) {
            event.target.value = addDateDots(event.target.value)
          }
        }}
        shouldCloseOnSelect={false}
        locale="ru"
        dateFormat="dd.MM.yyyy"
        strictParsing
        placeholderText="дд.мм.гггг"
        ariaInvalid={isError ? 'true' : undefined}
        ariaDescribedBy={ariaDescribedBy}
        maxDate={new Date()}
        popperPlacement="bottom-start"
        className={styles.input}
        calendarClassName={styles.calendar}
        showPopperArrow={false}
        renderCustomHeader={({ date, changeYear, changeMonth }) => (
          <div ref={headerRef} className={styles.customHeader}>
            {/* Выбор месяца */}
            <div className={styles.selectWrapper}>
              <button
                type="button"
                className={styles.selectButton}
                onClick={() => setOpenDropdown((prev) => (prev === 'month' ? null : 'month'))}
              >
                <span className={styles.monthLabel}>{MONTHS[getMonth(date)]}</span>
                <ArrowDownIcon
                  size={24}
                  className={`${styles.selectIcon} ${
                    openDropdown === 'month' ? styles.selectIconOpen : ''
                  }`}
                />
              </button>

              {openDropdown === 'month' && (
                <ul className={styles.dropdownList}>
                  {MONTHS.map((month, index) => (
                    <li key={month}>
                      <button
                        type="button"
                        className={`${styles.dropdownItem} ${
                          getMonth(date) === index ? styles.dropdownItemActive : ''
                        }`}
                        onClick={() => {
                          changeMonth(index)
                          changeTempDate((current) => setMonth(current, index))
                          setOpenDropdown(null)
                        }}
                      >
                        {month}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Выбор года */}
            <div className={styles.selectWrapper}>
              <button
                type="button"
                className={styles.selectButton}
                onClick={() => setOpenDropdown((prev) => (prev === 'year' ? null : 'year'))}
              >
                <span>{getYear(date)}</span>
                <ArrowDownIcon
                  size={24}
                  className={`${styles.selectIcon} ${
                    openDropdown === 'year' ? styles.selectIconOpen : ''
                  }`}
                />
              </button>

              {openDropdown === 'year' && (
                <ul className={styles.dropdownList}>
                  {YEARS.map((year) => (
                    <li key={year}>
                      <button
                        type="button"
                        className={`${styles.dropdownItem} ${
                          getYear(date) === year ? styles.dropdownItemActive : ''
                        }`}
                        onClick={() => {
                          changeYear(year)
                          changeTempDate((current) => setYear(current, year))
                          setOpenDropdown(null)
                        }}
                      >
                        {year}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
        calendarContainer={({ className, children }) => (
          <CalendarContainer className={className}>
            <div>{children}</div>
            <div className={styles.footer}>
              <Button type="button" variant="secondary" isFullWidth onClick={handleCancel}>
                Отменить
              </Button>
              <Button type="button" variant="primary" isFullWidth onClick={handleConfirm}>
                Выбрать
              </Button>
            </div>
          </CalendarContainer>
        )}
      />
      <CalendarIcon size={24} className={styles.icon} aria-hidden="true" />
    </div>
  )
}
