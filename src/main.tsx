import {createRoot} from 'react-dom/client'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import {About,Division,Insights,Contact,NotFound} from './pages/Company'
import {Products,Product} from './pages/Products'
import './styles/index.css'
const router=createBrowserRouter([{element:<Layout/>,children:[
 {path:'/',element:<Home/>},{path:'/about',element:<About/>},
 ...['software','ai','cybersecurity'].map(s=>({path:`/${s}`,element:<Division key={s} slug={s}/>})),
 {path:'/products',element:<Products/>},{path:'/products/:slug',element:<Product/>},
 {path:'/insights',element:<Insights/>},{path:'/contact',element:<Contact/>},{path:'*',element:<NotFound/>}
]}],{basename:import.meta.env.BASE_URL})
createRoot(document.getElementById('root')!).render(<RouterProvider router={router}/>)
