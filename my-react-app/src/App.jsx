import './App.css';
import {Routes, Route, useNavigate } from 'react-router-dom';
import PhotoOptions from './photoOptions';
import Phototaking from './phototaking';
import BorderOptions from './borderOptions';
import CopiesOption from './copiesOption';
import Printing from './printing';

function Home() {
  const LOCATION = '@ santa barbara';
  const navigate = useNavigate();
    return (
        <div className="page"
          onClick={() => navigate('/PhotoOptions')}
        >
          <h2>foto booth</h2>
          <h3>{LOCATION}</h3>
            Click anywhere to start
        </div>
    );
}

function App() {
  return (
    <div className="app-root">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/PhotoOptions" element={<PhotoOptions />} />
        <Route path="/Phototaking" element={<Phototaking />} />
        <Route path="/BorderOptions" element={<BorderOptions/>} />
        <Route path="/CopiesOption" element={<CopiesOption/>} />
        <Route path="/Printing" element={<Printing/>} />
      </Routes>
    </div>
  );
}
export default App
