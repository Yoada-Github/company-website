import { Routes, Route } from 'react-router-dom';
import Header from "./component/Header.jsx"
import Section from "./Section.jsx";
import Footer from "./component/Footer.jsx"
import Enterprise from './Enterprise.jsx';
import Home from './Home.jsx';
import Contact from './Contact.jsx';

function App() {

  return(
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/header' element={<Header/>}/>
      <Route path='/feature' element={<Section/>}/>
      <Route path='/enterprise' element={<Enterprise/>}/>
      <Route path='/footer' element={<Footer/>}/>  
      <Route path='/contact' element={<Contact/>}/>  
    </Routes>
  );
  
}

export default App
