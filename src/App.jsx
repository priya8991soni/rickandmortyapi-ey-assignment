import { useState } from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import CharacterList from'./components/CharacterList'
import CharacterDetail from './components/CharacterDetail'

function App() {

  return (
    <>
      <div>
        <h1>Characters:</h1>
        <nav>
          <Link to='/'>Home</Link>
        </nav>
        <Routes>
          <Route path='/' element={<CharacterList/>}/>
          <Route path='/:id' element={<CharacterDetail/>}/>
        </Routes>
      </div>
    </>
  )
}

export default App
