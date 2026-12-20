import './global.css'
import { RouterProvider } from 'react-router-dom'
import { videoRoutes } from './routing/route'

const App = () => {
  return (
    <RouterProvider router={videoRoutes}></RouterProvider>
  )
}

export default App