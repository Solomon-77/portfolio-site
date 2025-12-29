import { hydrate, prerender as ssr } from 'preact-iso'
import './index.css'
import { App } from './app.jsx'

if (typeof window !== 'undefined') {
    hydrate(<App />, document.getElementById('app'))
}

export async function prerender(data) {
    const { html, links } = await ssr(<App {...data} />)

    return {
        html: `<div id="app">${html}</div>`,
        links,
        head: {
            title: globalThis.title
        }
    }
}
