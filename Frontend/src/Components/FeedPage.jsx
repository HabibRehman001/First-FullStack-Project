import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function FeedPage() {
  const navigate = useNavigate()
  const [posts, setPost] = useState([
    {
      _id: "1",
      image:
        "https://images.unsplash.com/photo-1522314300028-8d1930f099eb?ixid=M3w4MjcwNjd8MHwxfHNlYXJjaHwxfHxTb2xvJTIwTGV2ZWxpbmd8ZW58MHx8fHwxNzcyMzY5NDM4fDA&ixlib=rb-4.1.0&fit=max&q=80",
      caption: "abc caption",
    },
  ])

  const toCreate = () => {
    navigate('/createPost')
  }

  useEffect(() => {
    axios
      .get('http://localhost:3000/post')
      .then((res) => {
        const fetchedPosts = Array.isArray(res.data?.post) ? res.data.post : []
        setPost(fetchedPosts)
      })
      .catch((err) => {
        console.error('Failed to fetch posts:', err)
        setPost([])
      })
  }, [])

  return (
    <section className="feed_Section">
      <h1>Feed Page</h1>
      <h3>View Your Posts here!</h3>
      {Array.isArray(posts) && posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>No posts available</h1>
      )}
      <div className="btn">
        <button className="btn1" type="button" onClick={toCreate}>
          Create More Post
        </button>
      </div>
    </section>
  )
}

export default FeedPage
