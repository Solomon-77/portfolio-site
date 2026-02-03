import { Router } from "preact-iso"
import { Home } from "../pages/Home"
import { Blog } from "../pages/Blog"
import { About } from "../pages/About"

export function Layout() {
    return (
        <div>
            <nav>
                <a href="/">home</a>
                <a href="/blog">blog</a>
                <a href="/about">about</a>
            </nav>
            <Router>
                <Home path='/' />
                <Blog path='/blog' />
                <About path='/about' />
            </Router>
        </div>
    )
}