import React from 'react'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom'
import CreatePost from './Components/CreatePost'
import FeedPage from './Components/FeedPage'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Navigate to='/feed' replace />} />
        <Route path='/createPost' element={<CreatePost />} />
        <Route path='/feed' element={<FeedPage />} />
      </Routes>
    </Router>
  )
}

export default App
