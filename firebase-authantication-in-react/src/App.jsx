import Signin from "./components/Signin/Signin"
import Signup from "./components/Signup/Signup"
import { Routes, Route } from "react-router-dom"

function App() {


  return (

    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
    </Routes>

  )
}

export default App
