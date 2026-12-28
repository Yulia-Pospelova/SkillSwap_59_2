import { useState } from 'react'
import { resetDemoData } from '@/api'
import { Button } from '@/shared/ui/Button'
import { InfoIcon } from '@/shared/ui/icons'
import { Modal } from '@/shared/ui/Modal'
import styles from './DemoBanner.module.css'

export const DemoBanner = () => {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  const handleReset = () => {
    resetDemoData()
    window.location.reload()
  }

  return (
    <div className={styles.banner}>
      <InfoIcon className={styles.icon} aria-hidden="true" />
      <p className={styles.text}>
        <strong className={styles.textTitle}>Демонстрационная версия.</strong> Все пользователи
        вымышленные, а изменения сохраняются только в вашем браузере.
      </p>
      <Button variant="text" className={styles.resetButton} onClick={() => setIsConfirmOpen(true)}>
        Сбросить демоданные
      </Button>

      <Modal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        ariaLabel="Сбросить демоданные?"
      >
        <div className={styles.dialog}>
          <h2 className={styles.dialogTitle}>Сбросить демоданные?</h2>
          <p className={styles.dialogText}>
            Пропадут изменения, сделанные в этом браузере: регистрации, сердечки, предложения обмена
            и правки профиля. Каталог вернётся к исходному виду.
          </p>
          <div className={styles.dialogActions}>
            <Button variant="secondary" onClick={() => setIsConfirmOpen(false)}>
              Отмена
            </Button>
            <Button variant="primary" onClick={handleReset}>
              Сбросить
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
