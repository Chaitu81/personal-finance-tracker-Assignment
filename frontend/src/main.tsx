import axios from 'axios';
import { getToken, clearToken } from './lib/auth';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Add from './pages/Add';
import Edit from './pages/Edit';
import Delete from './pages/Delete';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import './styles.css';
function App(){ return (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Dashboard/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>} />
    </Routes>
  </BrowserRouter>
);}
const token = getToken();
if (token) axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;
createRoot(document.getElementById('root')!).render(<App/>);

