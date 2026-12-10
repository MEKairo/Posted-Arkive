import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import { routes } from './config/routes'
import { ArkivePage } from './pages/ArkivePage'
import { CreateLetterPage } from './pages/CreateLetterPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ViewLetterPage } from './pages/ViewLetterPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.create} element={<CreateLetterPage />} />
          <Route path={routes.viewLetter} element={<ViewLetterPage />} />
          <Route path={routes.arkive} element={<ArkivePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
