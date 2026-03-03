import React from 'react'
function CreatePost() {
  return (
    <section className='create_post_section'>
        <h1>Create Post</h1>
        <form>
            <input type="file" name='image' accept='image/*' />
            <input placeholder='Caption' type="text" name='caption' required />
            <button type='submit'>Submit</button>
        </form>
    </section>
  )
}

export default CreatePost