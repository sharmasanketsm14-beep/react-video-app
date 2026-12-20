import React from 'react'

const Displayvideo = (props) => {
  // console.log(props); //{video: {…}} 

  let {video} = props 
  console.log(video);
  
  let {title , author} = video 
  
  return (
    <div>
      <h2>Title : {title}</h2>
      <h3>Author : {author}</h3>
    </div>
  )
}

export default Displayvideo