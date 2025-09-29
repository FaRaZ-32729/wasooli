import React from 'react'
import Home from './pages/Home'
import { Route, Routes } from 'react-router'
import AdminApp from './components/features/AdminApp'
import RequestDemo from './pages/RequestDemo'
import Pakages from './pages/Pakages'
import OurStory from './pages/OurStory'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/admin-app' element={<AdminApp />} />
        <Route path='/request' element={<RequestDemo />} />
        <Route path='/pakages' element={<Pakages />} />
        <Route path='/story' element={<OurStory />} />
      </Routes>

    </>
  )
}

export default App