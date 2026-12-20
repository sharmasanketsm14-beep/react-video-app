import style from './videos.module.css'

const Videoitem = (props) => {
  console.log(props);
  let{item,setVideo,setTitle}=props
  console.log(item);
  let{title,thumbnailUrl,subscriber,videoUrl}=item
  let changeVideo=()=>{
    setVideo(videoUrl)
    setTitle(title)
  }
  return (
    <main>
      <div>
        <img src={thumbnailUrl} className={style.image} onClick={changeVideo}/>
        <h3 className={style.heading}>{title}</h3>
        <h3 className={style.heading}>{subscriber}</h3>
      </div>
    </main>
  )
}

export default Videoitem