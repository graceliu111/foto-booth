import './App.css'
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect,useState } from 'react';
import { BackTimer } from './Timer';

const borderOptions = () => {
    const navigate = useNavigate();
    const [border, setBorder] = useState('None');
    const { state } = useLocation();
    const photos = state?.photos;

    return (
        <div className="page">
            <div className="horizontal-list1">
                {/*todo: add something that sends to the receipt the format of the thingy required*/}
                {/*todo: also add the drawings for each option for my visual learners like me out there*/}
              <div className="photo-option"
                onClick={() => {setBorder('white'), navigate('/Phototaking', { state: { photos }})}}
              >
                <a > white </a> 
              </div> 
              <div className="photo-option"
                onClick={() => {setBorder('gray'), navigate('/Phototaking', { state: { photos }})}} 
              >
                <a > gray </a> 
              </div> 
              <div className="photo-option"
                onClick={() => {setBorder('black'), navigate('/Phototaking', { state: { photos }})}} 
              >
                <a > black </a> 
              </div> 
              <div className="photo-option"
                onClick={() => {setBorder('black-pd'), navigate('/Phototaking', { state: { photos }})}}
              >
                <a >black polka dots</a> 
              </div>
              <div className="photo-option"
                onClick={() => {setBorder('white-pd'), navigate('/Phototaking', { state: { photos }})}}
              >
                <a >white polka dots</a> 
              </div> 
            </div>
            <h3>pick a border</h3>
            <BackTimer onComplete={() => {}} />
            <h4 onClick={() => navigate(-1)}
            >
                go back one</h4>
        </div>
    );
};
export default borderOptions;