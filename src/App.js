import './App.css';
import Navbar from './Navbar';
import Product from './Product';
import Footer from './Footer';
import Admin from './Admin';  
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/Product' element={<Product/>}/>
        <Route path='/Admin' element={<Admin/>}/>
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
