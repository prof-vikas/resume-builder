import { HashRouter } from 'react-router-dom'
import MainLayout from './app/layouts/MainLayout'
import AppRoutes from './app/routes/AppRoutes'

export default function App() {
  return (
    <HashRouter>
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    </HashRouter>
  )
}
