import './index.css' 
import React, { useContext } from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Result from './pages/Result'
import BuyCredit from './pages/BuyCredit'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './components/Login'
import { AppContext } from './context/AppContext'
import Verify from './pages/Verify'


const App = () => {

  const { showLogin } = useContext(AppContext)

  return (
   
  <div className='app-background px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen relative overflow-hidden'>
    <ToastContainer position='bottom-right' />
    <div className='floating-images absolute inset-0 -z-10'>
        <img src="https://img.freepik.com/free-photo/fantasy-troll-beautiful-environment_23-2151541270.jpg?semt=ais_hybrid&w=740" alt="float1" />
  <img src="https://img.freepik.com/free-photo/fantasy-troll-beautiful-environment_23-2151541270.jpg?semt=ais_hybrid&w=740" alt="float2" />
  <img src="https://img.freepik.com/free-photo/fantasy-troll-beautiful-environment_23-2151541270.jpg?semt=ais_hybrid&w=740" alt="float3" />
    </div>
    <Navbar />
    {showLogin && <Login />}
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/result' element={<Result />} />
      <Route path='/buy' element={<BuyCredit />} />
      <Route path='/verify' element={<Verify />} />
    </Routes>
    <Footer />
  </div>
)

}

export default App