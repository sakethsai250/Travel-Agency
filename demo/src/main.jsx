import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// import './index.css'
import { Login } from './login.jsx'
import { Landingpage } from './landingpage.jsx'
import {BusLandingpage}  from './Buslandingpage.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TrainLandingpage } from './trainlandingpage.jsx'
import About from './abhibusabout.jsx'
import { InitialPage } from './InitialPage.jsx'
import { Signup } from './signup.jsx'
import { CabLandingpage } from './cabLandingpage.jsx'
import { TravelLandingPage } from './globelandingpage.jsx'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
      <Route path='/' element={<InitialPage/>}/>
        <Route path='/Landingpage' element={<Landingpage/>}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/Signup' element={<Signup />}/>
        <Route path="/buslandingpage" element={<BusLandingpage/>}/>
        <Route path="/trainlandingpage" element={<TrainLandingpage/>}/>
        <Route path="/abhibusabout" element={<About/>}/>
        <Route path="/cablandingpage" element={<CabLandingpage/>}/>
        



      </Routes>
    </BrowserRouter>
     {/* <TravelLandingPage/> */}
  
  </React.StrictMode>,
)
