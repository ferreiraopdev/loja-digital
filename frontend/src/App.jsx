import { Route, Routes } from 'react-router-dom'
import './App.scss'
import Login from './components/Login'
import Loja from './components/Loja'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Loja />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </>
  )
}

export default App
