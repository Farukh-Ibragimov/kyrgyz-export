import { FacebookFilled } from '@shared/assets/icons/FacebookFilled'
import { TelegramFilled } from '@shared/assets/icons/TelegramFilled'
import { WhatsAppFilled } from '@shared/assets/icons/WhatsAppFilled'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import React from 'react'
import styles from './CertificationButtons.module.scss'

export const CertificationButtons: React.FC = () => {
  return (
    <section className={styles.social}>
      <div className={styles.container}>
        <div className={styles.buttons}>
          <CustomButton
            className={styles.download}
            variant='secondary'
          >
            Скачать
          </CustomButton>
          <div className={styles.icons}>
            <WhatsAppFilled />
            <TelegramFilled />
            <FacebookFilled />
          </div>
        </div>
      </div>
    </section>
  )
}
