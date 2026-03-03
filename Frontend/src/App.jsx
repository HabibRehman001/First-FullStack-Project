import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import CreatePost from './Components/CreatePost';
import FeedPage from './Components/FeedPage';
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/createPost' element={<CreatePost />} />
          <Route path='/feed' element={<FeedPage />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
