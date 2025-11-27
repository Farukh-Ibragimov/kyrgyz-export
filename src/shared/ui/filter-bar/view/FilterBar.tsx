import { useState, useRef, FC } from 'react'
import { IconArrowDown, IconReset } from '@shared/assets/icons'
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer'
import { Typography } from '@shared/ui/typography/view/Typography'
import { FILTERS } from '@shared/constants/consts'
import { useOutsideClick } from '@hooks/useOutsideClick'
import styles from './FilterBar.module.scss'

export const FilterBar: FC = () => {
  const [open, setOpen] = useState<string | null>(null)
  const [selected, setSelected] = useState<Record<string, string[]>>({})
  const containerRef = useRef<HTMLDivElement>(null)

  useOutsideClick(containerRef, () => {
    setOpen(null)
  })

  const toggleFilter = (key: string) => {
    setOpen(prev => (prev === key ? null : key))
  }

  const toggleOption = (filterKey: string, value: string) => {
    setSelected(prev => {
      const curr = prev[filterKey] || []
      const updated = curr.includes(value)
        ? curr.filter(v => v !== value)
        : [...curr, value]

      return { ...prev, [filterKey]: updated }
    })
  }

  const resetAll = () => setSelected({})
  // const applyFilters = () => console.log(selected)

  return (
    <MultiContainer className={styles.section}>
      <Typography
        variant='section'
        color='black'
        className={styles.title}
      >
        Фильтры
      </Typography>
      <div
        ref={containerRef}
        className={styles.container}
      >
        <div className={styles.box}>
          {FILTERS.map(filter => {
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
                  <Typography
                    variant={'btn'}
                    color={'black'}
                  >
                    {filter.label}
                  </Typography>
                  <IconArrowDown color='#060606'/>
                </button>

                {isOpen && (
                  <div className={styles.opened}>
                    {filter.options.map(opt => (
                      <label key={opt.value}>
                        <input
                          type='checkbox'
                          checked={selected[filter.key]?.includes(opt.value) || false}
                          onChange={() => toggleOption(filter.key, opt.value)}
                        />
                        <Typography
                          variant='microBody'
                          color='black'
                        >
                          {opt.label}
                        </Typography>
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
              <IconReset/>
              <Typography
                variant={'body'}
                color={'primary'}
              >
                Сбросить
              </Typography>
            </button>

            <button
              // onClick={applyFilters}
              className={styles.accept}
            >
              <Typography
                variant={'body'}
                color={'white'}
              >
                Применить
              </Typography>
            </button>
          </div>
        </div>
      </div>
    </MultiContainer>
  )
}