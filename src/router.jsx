import { createBrowserRouter } from "react-router-dom"
import { Meteoritos } from "./meteoritos"
import { DetalleMeteorito } from "./DetalleMeteorito"
import App from "./App"

export const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <App />
    },
    {
        path: "/meteoritos",
        element: <Meteoritos />
    },
    {
        path: "/meteoritos/:id",
        element: <DetalleMeteorito />
    }
])