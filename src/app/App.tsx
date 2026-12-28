import { IS_DEMO_MODE } from '@/api'
import { DemoBanner } from '@/features/demo/ui/DemoBanner'
import { StoreProvider } from './providers/StoreProvider'
import { AppRouter } from './providers/RouterProvider'
import './styles/global.css'

export function App() {
  return (
    <StoreProvider>
      {IS_DEMO_MODE && <DemoBanner />}
      <AppRouter />
    </StoreProvider>
  )
}
