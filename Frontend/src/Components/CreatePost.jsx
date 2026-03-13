import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function CreatePost() {
  const navigate = useNavigate()

  const feedPageDir = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)

    try {
      await axios.post('http://localhost:3000/create-post', formData)
      navigate('/feed')
    } catch (err) {
      console.error('Create post failed:', err)
    }
  }

  return (
    <section className='create_post_section'>
      <h1>Create Post</h1>
      <form onSubmit={feedPageDir}>
        <input type='file' name='image' accept='image/*' required />
        <input placeholder='Caption' type='text' name='caption' required />
        <button  type='submit'>Submit</button>
      </form>
    </section>
  )
}

export default CreatePost
