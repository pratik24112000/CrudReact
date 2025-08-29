import React from 'react'
import Form from './components/Form'
import Data from './components/Data'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Error from './components/Error'
import Navbar from './components/Navbar'
import Update from './components/Update'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Form />} />
          <Route path='/data' element={<Data />} />
          <Route path='/edit/:id' element={<Update />} />
          <Route path='*' element={<Error />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App