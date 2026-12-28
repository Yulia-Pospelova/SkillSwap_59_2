import type { IconProps } from './types'

export const InfoIcon = ({ size = '100%', ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
    <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" d="M12 11v5" />
    <circle cx="12" cy="8" r="1" fill="currentColor" />
  </svg>
)
