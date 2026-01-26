import { Router } from "preact-iso"
import { Home } from "../pages/Home"
import { Blog } from "../pages/Blog"

export function Layout() {
    return (
        <div>
            <Router>
                <Home path='/' />
                <Blog path='/blog' />
            </Router>
        </div>
    )
}