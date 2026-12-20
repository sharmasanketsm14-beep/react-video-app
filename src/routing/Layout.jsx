import {Toaster} from 'react-hot-toast' 
import Navbar from '../crudfiles/Navbar'
import { NavLink, Outlet } from 'react-router-dom'


const Layout = () => {
  return (
    <>
    <Toaster/>
    <Navbar/>
    <main className="layout">
      <section className="sidebar">
        <ul>
          <li>
            <NavLink to='/addinfo'>Addinfo</NavLink>
          </li>
          <li>
            <NavLink to='/videodata'>Videodata</NavLink>
          </li>
          <li>
            <NavLink to='/videos'>Videos</NavLink>
          </li>
        </ul>
      </section>
      <Outlet/>
    </main>
    </>
  )
}

export default Layout 