import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './App.css';

const CopiesOption = () => {
    const [copies, setCopies] = useState(1);
    const navigate = useNavigate();
    const MIN_COPIES = 1;
    const MAX_COPIES = 10;
    return(
        <div className='page'>
            <h2>copies</h2>
            <div className='horizontal-list'>
                <button onClick={() => {copies < MAX_COPIES ? setCopies(copies+1): null}}>+</button>
                <h3>{copies}</h3>
                <button onClick={() => {copies > MIN_COPIES ? setCopies(copies-1): null}}
                    >-</button>
            </div>
            <h3 onClick={() => navigate('/Printing', { state: { copies } })}>click here to continue</h3>
        </div>
    );
};

export default CopiesOption;

