import React from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  useLocation,
  BrowserRouter
} from 'react-router-dom';
import Home from './pages/Home';
import Contact from './pages/Contact';
import About from './pages/About';
import Users from './pages/Users';
import User from './pages/User';
import Error from './pages/Error';
import Navbar from './components/Navbar';


const App = () => {
  return (
   <BrowserRouter>
   <Navbar />
   <Routes>
    <Route path="/" element={<Home/>}></Route>
    <Route path="contact" element={<Contact/>}></Route>
    <Route path="about" element={<About/>}></Route>
    <Route path="users" element={<Users/>}></Route>
    <Route path="users/:user" element={<User/>}></Route>
    <Route path="*" element={<Error/>}></Route>
   </Routes>
   </BrowserRouter>
  )
}

export default App