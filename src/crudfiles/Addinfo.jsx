import { useState } from "react";
import axios from "../modifiedaxios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Addinfo = () => {

     let [videoinfo , setVideoInfo] = useState({
        title : "",
        thumbnailUrl : "",
        author : "",
        videoUrl : "",
        description : "",
        subscriber : "" 
     })

     let {title , thumbnailUrl , author , videoUrl , description, subscriber} = videoinfo

     let handleChange = (e)=>{
        let {name , value} = e.target 
        setVideoInfo({...videoinfo, [name]:value})
     } 

     let navigate = useNavigate() 

     let handleSubmit = (e)=>{
        e.preventDefault() 
        let payload = videoinfo 
        axios.post("/videos" , payload)
        navigate("/videodata") 
        toast.success("Videodata added successfully!")
     }

  return (
    <main className="content">
      <h1>Add Videodata</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input type="text" 
          placeholder="Enter title of video" 
          name="title"
          value={title}
          onChange={handleChange}/>
        </div>

        <div className="form-group">
          <label>ThumbnailUrl</label>
          <input type="text" 
          placeholder="Enter thumbnailUrl of video" 
          name="thumbnailUrl"
          value={thumbnailUrl}
          onChange={handleChange}/>
        </div>

        <div className="form-group">
          <label>Author</label>
          <input type="text" 
          placeholder="Enter author of video" 
          name="author"
          value={author}
          onChange={handleChange}/>
        </div>

        <div className="form-group">
          <label>VideoUrl</label>
          <input type="text" 
          placeholder="Enter videoUrl of video" 
          name="videoUrl"
          value={videoUrl}
          onChange={handleChange}/>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            cols={40}
            rows={10}
            placeholder="Enter description of video"
          name="description"
          value={description}
          onChange={handleChange}></textarea>
        </div>

        <div className="form-group">
          <label>Subscriber</label>
          <input type="text" 
          placeholder="Enter subscriber of video" 
          name="subscriber"
          value={subscriber}
          onChange={handleChange}/>
        </div>

        <div className="form-group">
          <button>Add Videodata</button>
        </div>
      </form>
    </main>
  );
};

export default Addinfo;
