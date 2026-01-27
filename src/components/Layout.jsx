import { Router } from "preact-iso"
import { Home } from "../pages/Home"
import { Blog } from "../pages/Blog"
import { About } from "../pages/About"

export function Layout() {
    return (
        <div>
            <Router>
                <Home path='/' />
                <Blog path='/blog' />
                <About path='/about' />
            </Router>
        </div>
    )
}