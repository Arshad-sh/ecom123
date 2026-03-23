import App from './App'
import 'bootstrap/dist/css/bootstrap.min.css' 
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Error from './pages/Error'
import Nav from './pages/Nav'
import Register from './pages/Register'
import Product from './pages/Product'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Productd  from './pages/Productd'
import Counter1 from './pages1/Counter1'
import ThemeProvider from './Context/ThemeContext'
import Myapp1 from './pages1/Myapp1'
import Counter2 from './pages1/Counter2'


const router = createBrowserRouter([
    // {
    // path:"/home",
    // element:<Home />,
    // },
    // {
    //  path:"/home",
    // element:<About />
    // }

    {
        path:"/",
        element:<Nav />,
        errorElement:<Error />,
        children:[

            {
        index:"/home",
        element:<Home />
    },
    
            {
        path:"/home",
        element:<Home />
    },
    {
     path:"/about",
     element:<About />   
    },
      {
        path:"/contact",
        element:<Contact />
    },
    {
     path:"/reg",
     element:<Register />   
    },
      {
        path:"/login",
        element:<Login />
    },
    {
     path:"/product",
     element:<Product />   
    },
    {
     path:"/product/:pid",
     element:<Productd />   
    },
    //  {
    //  path:"*",
    //  element:<About />   
    // },
     {
     path:"/counter1",
     element:<Counter1 />   
    },
      {
     path:"/myapp1",
     element:<Myapp1 />   
    },
      {
     path:"/counter2",
     element:<Counter2 />   
    },
    
        ]
    }
])

createRoot(document.getElementById('root')).render(
 <>
 <ThemeProvider>
     <RouterProvider router={router} />
 </ThemeProvider>
  

 </>
)