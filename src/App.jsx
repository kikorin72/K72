import React from 'react'
import './index.css'
import {Link, Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import MyWork from './pages/MyWork'

const App = () => {
  return (
    <div className='text-white'>
      {/* <Link className="text-blue-400 mr-4 text-sm" to='/about'> About </Link>
      <Link className="text-blue-400 mr-4 text-sm" to='/work'> Work </Link>
      <Link className="text-blue-400 mr-4 text-sm" to='/'> Home </Link> */}
      <Routes>
        <Route path='/' element={ <Home /> } />
        <Route path='/about' element={ <About /> } />
        <Route path='/work' element={ <MyWork /> } />
      </Routes>
    </div>
  )
}

export default App
