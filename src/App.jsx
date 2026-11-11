import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
  {
    path: "/",
    element:  <Home />
  },
  {
    path: "/about",
    element:  <About />
  },
  {
    path: "/contact",
    element:  <Contact />
  },
])

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
