
//. Write syntax for a basic BrowserRouter setup with Home and About routes
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './Navbar';

function Route() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}
export default Route;