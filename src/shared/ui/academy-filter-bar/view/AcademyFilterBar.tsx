import { useOutsideClick } from '@hooks/useOutsideClick'
import { IconArrowDown, IconReset } from '@shared/assets/icons'
import { ACADEMY_FILTERS } from '@shared/constants/consts'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { FC, useRef, useState } from 'react'
import styles from './AcademyFilterBar.module.scss'

export const AcademyFilterBar: FC = () => {
  const [open, setOpen] = useState<string | null>(null)
  const [selected, setSelected] = useState<Record<string, string[]>>({})
  const containerRef = useRef<HTMLDivElement>(null)

  useOutsideClick(containerRef, () => {
    setOpen(null)
  })

  const toggleFilter = (key: string) => {
    setOpen((prev) => (prev === key ? null : key))
  }

  const toggleOption = (filterKey: string, value: string) => {
    setSelected((prev) => {
      const curr = prev[filterKey] || []
      const updated = curr.includes(value) ? curr.filter((v) => v !== value) : [...curr, value]

      return { ...prev, [filterKey]: updated }
    })
  }

  const resetAll = () => setSelected({})
  const applyFilters = () => {
    console.log('Применены фильтры:', selected)
  }

  return (
    <div className={styles.section}>
      <div
        className={styles.box}
        ref={containerRef}
      >
        {ACADEMY_FILTERS.map((filter) => {
          const isOpen = open === filter.key

          return (
            <div
              key={filter.key}
              className={styles.elementBlock}
            >
              <button
                onClick={() => toggleFilter(filter.key)}
                className={styles.element}
              >
                <span className={styles.filterLabel}>{filter.label}</span>
                <IconArrowDown color='#060606' />
              </button>

              {isOpen && (
                <div className={styles.opened}>
                  {filter.options.map((opt) => (
                    <label
                      key={opt.value}
                      className={styles.optionItem}
                    >
                      <input
                        type='checkbox'
                        checked={selected[filter.key]?.includes(opt.value) || false}
                        onChange={() => toggleOption(filter.key, opt.value)}
                      />
                      <span className={styles.optionLabel}>{opt.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )
        })}

        <div className={styles.btns}>
          <button
            onClick={resetAll}
            className={styles.resetBtn}
          >
            <IconReset />
            <span className={styles.resetText}>Сбросить</span>
          </button>

          <CustomButton
            color='blue'
            variant='primary'
            size='md'
            onClick={applyFilters}
            className={styles.acceptButton}
          >
            Применить
          </CustomButton>
        </div>
      </div>
    </div>
  )
}
