import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from "react-router";
import { Box } from "@mui/material";
import Nav from "./partials/nav";
import Footer from "./partials/footer";
import home from "./routes/home";
import shop from "./routes/shop";
import cart from "./routes/cart";
import product from "./routes/product";
import about from "./routes/about";
import policy from "./routes/policy";
import unknown from "./routes/unknown";

// Final wrapper connecting navbar and footer, and also another wrapper to ensure it displays correctly.
function NavFooterWrapper() {
    return (
    <Box className="flex flex-col items-center min-h-screen m-0">
        <Nav/>
        <Box className="flex grow w-full h-full">
        <Outlet/>
        </Box>
        <Footer/>
        <ScrollRestoration/>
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
                product,
                about,
                policy,
                unknown
            ]
        }
    ])

    return (
        <RouterProvider router={router}/>
    );
}

export default Router;