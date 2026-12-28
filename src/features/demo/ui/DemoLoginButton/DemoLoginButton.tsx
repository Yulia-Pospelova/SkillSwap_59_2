import styles from './DemoLoginButton.module.css'

type DemoLoginButtonProps = {
  onClick: () => void
  disabled?: boolean
}

export const DemoLoginButton = ({ onClick, disabled }: DemoLoginButtonProps) => (
  <button type="button" className={styles.button} onClick={onClick} disabled={disabled}>
    <span className={styles.title}>Войти как демопользователь</span>
    <span className={styles.caption}>Без регистрации</span>
  </button>
)
