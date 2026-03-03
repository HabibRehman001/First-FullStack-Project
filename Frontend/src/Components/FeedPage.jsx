import React,{useState} from 'react'

function FeedPage() {
    const [posts] = useState([
        {
            _id:"1",
            image:'https://images.unsplash.com/photo-1522314300028-8d1930f099eb?ixid=M3w4MjcwNjd8MHwxfHNlYXJjaHwxfHxTb2xvJTIwTGV2ZWxpbmd8ZW58MHx8fHwxNzcyMzY5NDM4fDA&ixlib=rb-4.1.0&fit=max&q=80',
            caption:'abc caption'
        }
    ])
  return (
    <section className='feed_Section'>
        <h1>feed</h1>
{
    posts.length > 0 ? (
    posts.map( ( post ) => (
    <div key={post._id} className='post-card'>
    <img src={post.image} alt={post.caption} />
    <p>{post.caption}</p>
    </div>
    ))
) : (
<h1>No posts available</h1>
)
}
    </section>
  )
}

export default FeedPage
