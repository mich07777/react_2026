import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Login from './pages/Login';
import Setting from './pages/Setting';
import Navbar from './componets/Navbar';
import { Provider } from "react-redux";
import store from './store/store';
import Private from './componets/Private';

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/login' element={<Login />}></Route>
          <Route element={<Private />}>
          <Route path='/setting' element={<Setting />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>

  )
}

export default App