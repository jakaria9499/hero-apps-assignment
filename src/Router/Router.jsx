import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import PageNotFound from "../pages/PageNotFound/PageNotFound";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installation from "../pages/Installation/Installation";
import AppNotFound from "../pages/AppNotFound/AppNotFound";
import AppDetails from "../pages/AppDetails/AppDetails";
import Loading from "../component/Loading/Loading";

const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <PageNotFound></PageNotFound>,
        children: [
            {
                index: true,
                path: "/",
                loader:()=>fetch('/app.json'),
                Component: Home
            },
            {
                path: "/apps",
                loader:()=>fetch('/app.json'),
                Component: Apps
            },
            {
                path: "/installation",
                loader:()=>fetch('/app.json'),
                Component: Installation
            },{
                path:"loading",
                Component: Loading
            },
            {
                path: "/apps/:id",
                loader:()=>fetch('/app.json'),
                errorElement: <AppNotFound></AppNotFound>,
                Component: AppDetails
            }
        ]
    }
])


export default router;