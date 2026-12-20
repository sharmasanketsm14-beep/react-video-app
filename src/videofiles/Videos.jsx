import Player from './Player'
import Videoitem from './Videoitem'
import style from './videos.module.css'
// import Player from './Player'
// import Videoitem from './Videoitem'
// import style from './videos.module.css'
import { useEffect, useState } from 'react'
import axios from 'axios'

const Videos = () => {

  let [state , setState] = useState([])
  let [video, setVideo] = useState("https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_640x360.m4v")
  let [title , setTitle] = useState("Big Buck Bunny")
  
    useEffect(()=>{
      axios.get("http://localhost:4000/videos")
      .then((response)=>{
          // console.log(response.data); //[{…}, {…}, {…}, {…}, {…}, {…}]
          setState(response.data)   
      })
    },[video,title])

// const Videos = () => {
  return (
    <main className={style.videoBlock}>
      <aside className={style.left}>
        <Player video={video} title={title}/>
      </aside>
      <aside className={style.right}>
        {
          state.map((item,index)=>{
            return <Videoitem item={item} key={item.id} setVideo={setVideo} setTitle={setTitle}/>
          })
        }
      </aside>
    </main> 
  )
}

export default Videos 