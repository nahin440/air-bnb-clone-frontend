// App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import RootLayout from './RootLayout'
import HomePage from './Pages/Home/HomePage'
import PropertyDetail from './Pages/PropertyDetail/PropertyDetail'
import ExperienceDetail from './Pages/ExperienceDetail/ExperienceDetail'
import ServiceDetail from './Pages/ServiceDetail/ServiceDetail'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="property/:id" element={<PropertyDetail />} />
          <Route path="experience/:id" element={<ExperienceDetail />} />
          <Route path="service/:id" element={<ServiceDetail />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App