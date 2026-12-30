import { createBrowserRouter } from "react-router";
import LoginPage from "../app/auth/login";
import Register from "../app/auth/register";
const Router = createBrowserRouter([
    {
        path:'/login',
        element:<LoginPage />
    },
    {
        path:'/register',
        element:<Register/>
    },
    {
        path:'*',
        element:<p>404 page.....</p>
    }
])

export default Router