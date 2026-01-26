import { LocationProvider } from "preact-iso"
import { Layout } from "./components/Layout"

export function App() {
    return (
        <div>
            <LocationProvider>
                <Layout />
            </LocationProvider>
        </div>
    )
}