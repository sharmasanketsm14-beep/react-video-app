import style from './videos.module.css'
import { useRef  , useEffect, useState} from 'react';
const Player = (props) => {
  // console.log(props);
  let {video , title} = props 

   let videoRef = useRef()
  //  console.log(videoRef); //{current : undefined} 

   useEffect(()=>{
       if(videoRef.current){
        // videoRef.muted=true
          videoRef.current.play()
       }
   },[])

   let [play , setPlay] = useState(false) // to play/pause the video
  //  let[mute,setMute]=useState(true)

   let playorPause = ()=>{
     if(play === true){
        videoRef.current.play()
     } else {
       videoRef.current.pause()
     }
     setPlay(!play) //false  => true , true => false 
   }
  //  let muteOrunmute = ()=>{
  //    videoRef.current.muted = mute //true=> mute , false=>unmute
  //    setMute(!mute)  //true => false , false=> true 
  //  }
   
  return (
    <main className={style.playerBox}>
      <h2 className={style.heading}>Video Player</h2>
      <video src={video} className={style.leftvideo} ref={videoRef} onClick={playorPause}></video>
      <h3 className={style.heading}>{title}</h3>
      <button onClick={playorPause}>{play ? "Play" : "Pause"}</button>
      {/* <button onClick={muteOrunmute} className={style.btn}>{mute ? "Mute" : "Unmute"}</button> */}
    </main>
  )
}

export default Player