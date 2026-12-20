import React, { useState , useEffect} from 'react'
import Search from './Search'
import axios from '../modifiedaxios'
import Displayvideo from './Displayvideo'

const Allvideos = () => {

    let [searchTerm , setSearchterm] = useState("") 
    let [state , setState] = useState([])

    let handleSearch = (term)=>{ //term=> It is the term that user is searching for
        setSearchterm(term)  
    }

    useEffect(()=>{
       axios.get("/videos")
       .then((response)=>{
          console.log(response.data);
          setState(response.data)
       })
    },[])

    let filteredData = state.filter((value,index)=>{
          if(searchTerm == ""){
             return value  // all values are returned if nothing is searched
          } else if(value.title.toLowerCase().includes(searchTerm.toLowerCase())){
            return value  // only those data will return whose title matches with searched title 
          }
    }).map((video,index)=>{  
         return <Displayvideo key={video.id} video={video}/>
    })

  return (
    <>
    <Search handleSearch={handleSearch}/>
    {state == [] ? "No videos" : filteredData}
    </>
  )
}

export default Allvideos

