import { useLocation, useNavigate } from 'react-router-dom';

import './App.css'

const Printing = () => {
    const { state } = useLocation();
    const copies = state?.copies;
    return(
        <div className='page'>
            <h4>printing {copies} copies...</h4>
        </div>
    );
};

export default Printing;