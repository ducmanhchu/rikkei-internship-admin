import "./App.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/index.js";

function App() {
  return <div className="app">
    <RouterProvider router={router} future={{
      v7_startTransition: true
    }} />
  </div>;
}

export default App;
