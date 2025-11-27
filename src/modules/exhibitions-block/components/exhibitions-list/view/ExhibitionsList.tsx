import { FC, useState } from 'react'
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard'
import { MultiContainer, Typography } from '@shared/ui'
import { ExhibitionsFilters } from '@shared/constants/consts'
import styles from './ExhibitionsList.module.scss'
import { IExhibitionsListProps } from '../types/types'

export const ExhibitionsList: FC<IExhibitionsListProps> = ({ events }) => {
  const [filter, setFilter] = useState<'exhibition' | 'trade-mission'>('exhibition')

  const filteredEvents = events.filter((event) => event.category === filter)

  return (
    <section>
      <MultiContainer className={styles.container}>
        <div className={styles.filters}>
          {ExhibitionsFilters.map(({ key, label }) => {
            const isActive = filter === key
            return (
              <button
                key={key}
                className={`${styles.filterBtn} ${isActive ? styles.active : ''}`}
                onClick={() => setFilter(key)}
              >
                <Typography
                  variant='btn'
                  color={isActive ? 'white' : 'primary'}
                >
                  {label}
                </Typography>
              </button>
            )
          })}
        </div>

        <div className={styles.cardsList}>
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              {...event}
              // onDetailsClick={() => console.log('DETAILS', event.id)}
            />
          ))}
        </div>
      </MultiContainer>
    </section>
  )
}
