import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import { Box } from "@mui/material";
import Nav from "./partials/nav";
import Footer from "./partials/footer";
import home from "./routes/home";
import shop from "./routes/shop";
import cart from "./routes/cart";
import unknown from "./routes/unknown";

// Final wrapper connecting navbar and footer, and also another wrapper to ensure it displays correctly.
function NavFooterWrapper() {
    return (
    <Box className="flex flex-col justify-center items-center min-h-screen m-0">
        <Nav/>
        <Box className="flex grow w-screen h-full">
        <Outlet/>
        </Box>
        <Footer/>
    </Box>
    )
}

function Router() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <NavFooterWrapper/>,
            errorElement: <></>,
            // loader: TBA
            id: "root",
            children: [
                home,
                shop,
                cart,
                unknown
            ]
        }
    ])

    return (
        <RouterProvider router={router}/>
    );
}

export default Router;