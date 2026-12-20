import {useEffect , useState} from 'react'
import axios from '../modifiedaxios'
import { VscEdit } from "react-icons/vsc";
import { AiOutlineDelete } from "react-icons/ai";
import { Link } from 'react-router-dom';

const Videodata = () => {

  let [videoInfo , setVideoInfo] = useState([])

   async function getData(){
      let response =await axios.get("/videos")
      console.log(response.data);
      setVideoInfo(response.data)
    }

    useEffect(()=>{
       getData()
    },[])

  return (
    <section className='vdatablock'>
        <h1>VideoInfo</h1>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Subscribers</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {
              videoInfo.map((value)=>{
                return (
                  <tr key={value.id}>
                    <td>{value.title}</td>
                    <td>{value.author}</td>
                    <td>{value.subscriber}</td>
                    <td className='icon'><Link to={`/editinfo/${value.id}`}><VscEdit/></Link></td>
                    <td className='icon'><AiOutlineDelete/></td>

                  </tr>
                )
              })
            }
          </tbody>
        </table>
    </section>
  )
}

export default Videodata