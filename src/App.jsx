import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Login";
import Profile from "./Profile";
import Body from "./Body"; 
function App() {

  return (
    <>
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Body />}>
          <Route index element={<h1>Home Page</h1>} />
          <Route path="login" element={<Login />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
