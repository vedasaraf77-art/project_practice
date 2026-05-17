import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Navmenu from '../components/Navmenu'

const MainLayout = () => {
  return (
    <div>
        <Navmenu/>
      <main style={{ minHeight: '80vh',margin: '1em' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout