import "./App.css";
import { RouterProvider } from "react-router-dom";
import { OklchColorScheme } from "./color-scheme/mod.js";
import { router } from "@app/router";

function App() {
    return <div className="app">
        <OklchColorScheme>
            <RouterProvider router={router} />
        </OklchColorScheme>
    </div>;
}

export default App;
