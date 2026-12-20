import { createBrowserRouter } from "react-router-dom";
import Addinfo from '../crudfiles/Addinfo'
import Editinfo from '../crudfiles/Editinfo'
import Videodata from '../crudfiles/Videodata'
import Notfound from '../crudfiles/Notfound'
import Layout from './Layout'
import Videos from '../videofiles/Videos'
import Allvideos from "../searchfiles/Allvideos";
export let  videoRoutes = createBrowserRouter([
    {
        path : '/',
        element : <Layout/>,
        children : [
            
            {
                path : '/addinfo',
                element : <Addinfo/>
            },
            {
                path : '/editinfo/;id',
                element : <Editinfo/>
            },
            {
                path : '/videodata',
                element : <Videodata/>
            },
            {
                path : '/videos',
                element : <Videos/>
            },
            {
                path : '/Allvideos',
                element :<Allvideos/>
            },
            {
                path : '*',
                element : <Notfound/>
            }
        ]
    }
]) 