import './App.css';
import { useNavigate } from 'react-router-dom';
import { useEffect,useState } from 'react';
import { BackTimer } from './Timer';
import photo1 from './assets/1photo.png';
import photo3 from './assets/3photo.png';
import photo4 from './assets/4photo.png';

const PhotoOptions = () => {
  const navigate = useNavigate();
    const [numOfPhotos, setNumOfPhotos] = useState(0);

    return (
        <div className="page">
            <div className="horizontal-list">
                {/*todo: add something that sends to the receipt the format of the thingy required*/}
                {/*todo: also add the drawings for each option for my visual learners like me out there*/}
              <div className="photo-option"
                onClick={() => {setNumOfPhotos(1), navigate('/BorderOptions', { state: { photos: 1 }})}}
                style={{ transform: 'translateY(34px)' }}
              >
                <img style={{width: 45}}
                  src={photo1}></img>
                <a >1 photo</a> 
              </div> 
              <div className="photo-option"
                onClick={() => {setNumOfPhotos(3), navigate('/BorderOptions', { state: { photos: 3 }})}} 
              >
                <img src={photo3}></img>
                <a >3 photos</a> 
              </div> 
              <div className="photo-option"
                onClick={() => {setNumOfPhotos(4), navigate('/BorderOptions', { state: { photos: 4 }})}}
              >
                <img src={photo4}></img>
                <a >4 photos</a> 
              </div>  
            </div>
            <h3>pick a photo strip template</h3>
            <BackTimer onComplete={() => {}} />
            <h4 onClick={() => navigate(-1)}
            >
                go back now</h4>
        </div>
    );
};
export default PhotoOptions;

