import { Routes, Route } from 'react-router-dom'
import Home from '../../pages/Home'
import Login from '../../pages/Login'
import Builder from '../../pages/Builder'
import History from '../../pages/History'
import FeedbackHistory from '../../pages/FeedbackHistory'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/builder" element={<Builder />} />
      <Route path="/history" element={<History />} />
      {/* <Route path="/feedback" element={<FeedbackHistory />} /> */}

    </Routes>
  )
}
