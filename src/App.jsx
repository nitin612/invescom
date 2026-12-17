import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Mentors from './pages/Mentors'
import ModelPortfolio from './pages/ModelPortfolio'
import TrackRecord from './pages/TrackRecord'
import Membership from './pages/Membership'
import Faqs from './pages/Faqs'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="mentors" element={<Mentors />} />
          <Route path="model-portfolio" element={<ModelPortfolio />} />
          <Route path="track-record" element={<TrackRecord />} />
          <Route path="membership" element={<Membership />} />
          <Route path="faqs" element={<Faqs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
