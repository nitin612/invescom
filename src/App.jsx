import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Join from './pages/Join'
import JoinStatus from './pages/JoinStatus'
import Policy from './pages/Policy'
import Contact from './pages/Contact'

const POLICY_PATHS = ['terms', 'privacy', 'refund-policy', 'delivery-policy']

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="join" element={<Join />} />
          <Route path="join/status" element={<JoinStatus />} />
          {POLICY_PATHS.map((p) => (
            <Route key={p} path={p} element={<Policy />} />
          ))}
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
