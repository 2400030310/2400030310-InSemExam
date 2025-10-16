import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import First from './components/First.jsx'
import Hoook from './components/Hoook.jsx'
import Inline from './components/Inline.jsx'
import Calcu from './components/Calcu.jsx'
import Parent from './components/Parent.jsx'
import Boot from './components/Boot.jsx'
import Login from './components/Login.jsx'
import Registration from './components/Registration.jsx'
import Counter from './components/Counter.jsx'
import Todo from './components/Todo.jsx'
import { BrowserRouter } from 'react-router-dom'
import Master from './components/Master.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <BrowserRouter><Master /></BrowserRouter>
  </StrictMode>,
)