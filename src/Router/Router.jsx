import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import PageNotFound from "../pages/PageNotFound/PageNotFound";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installation from "../pages/Installation/Installation";
import AppNotFound from "../pages/AppNotFound/AppNotFound";
import AppDetails from "../pages/AppDetails/AppDetails";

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
                Component: Installation
            },
            {
                path: "/error",
                Component: AppNotFound
            },
            {
                path: "/error404",
                Component: PageNotFound
            },
            {
                path: "/details/:id",
                loader:()=>fetch('/app.json'),
                Component: AppDetails
            }
        ]
    }
])


export default router;