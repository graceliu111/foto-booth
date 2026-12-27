import { useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import { useState } from 'react';
import { PhotoTimer } from './Timer';

const Phototaking = () => {
    const[photoCount, setPhotoCount] = useState(0);
    const { state } = useLocation();
    const photos = state?.photos;
    const navigate = useNavigate();
    const photoComplete = () => {
        const completed = photoCount + 1;
        console.log('taking picture', completed, 'of', photos);
        if (completed == photos) {
            navigate('/CopiesOption'); 
        } else {
            setPhotoCount(completed);
        }
    }
    
    return (
        <div className="page">
                <PhotoTimer key={photoCount} onComplete={photoComplete} />
         </div>
    );
};

export default Phototaking;

