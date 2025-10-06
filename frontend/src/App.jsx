import React from 'react'
import {Route,Routes} from 'react-router-dom';
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Login from './pages/Login';
import About from './pages/About';
import Contact from './pages/Contact';
import MyProfile from './pages/MyProfile';
import MyAppointments from './pages/MyAppointments';
import Appointment from './pages/Appointment';
import Navbar from "./components/Navbar.jsx"; // ή "./components/Navbar"
import './App.css';
import Footer from './components/Footer.jsx'; // ή "./components/Footer"
import '../src/index.css'
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Register from './pages/Register.jsx';
const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctors' element={<Doctors />} />
        <Route path='/doctors/:speciality' element={<Doctors />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/my-profile' element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
        <Route path='/my-appointments' element={<ProtectedRoute><MyAppointments /></ProtectedRoute>} />
        <Route path='/appointment/:docId' element={<Appointment />} />
        <Route path='/register' element={<Register />} />
      </Routes>
      <Footer />
      </div>
  )
}

export default App