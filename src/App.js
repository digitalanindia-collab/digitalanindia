
import './App.css';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Routes,Route } from 'react-router-dom';
import About from './pages/About';
import Home from './pages/Home';
import Blogs from './pages/Blogs';
import Login from './pages/Login';
import Location from './pages/Location';
import Contact from './pages/Contact';

import 'aos/dist/aos.css';


// import './assets/css/style.css';
// import './assets/css/common.css';


// import common from '..public/common'

function App() {
 

 return (
  <>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/location" element={<Location />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
  </>
 )
}

export default App;
