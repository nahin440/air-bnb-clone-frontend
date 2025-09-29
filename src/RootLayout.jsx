import React from 'react'
import { Outlet } from 'react-router-dom'
// import Header from '../components/common/Header/Header'
import Footer from './Components/Footer/Footer'
// import Header from './Components/Header/Header'
// import Footer from '../components/Footer/Footer'

const RootLayout = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* <Header /> */}
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default RootLayout