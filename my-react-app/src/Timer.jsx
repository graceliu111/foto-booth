import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const BACK_COUNTDOWN_SECONDS = 20;
const INTERVAL_MILLISECONDS = 1000;

export const BackTimer = ({ onComplete }) => {
    const navigate = useNavigate();
    const [secondsLeft, setSecondsLeft] = useState(BACK_COUNTDOWN_SECONDS);

    useEffect(() => {
        if (secondsLeft <= 0) {
            navigate('/');
            return;
        }

        const timeoutId = setTimeout(() => {
            setSecondsLeft(seconds => seconds - 1);
        }, INTERVAL_MILLISECONDS);

        return () => clearTimeout(timeoutId);
    }, [secondsLeft, onComplete]);

    return <div aria-live="polite">{`back to start page in ${secondsLeft} sec`}</div>;
}


const PHOTO_COUNTDOWN_SECONDS = 5;

export const PhotoTimer = ({ onComplete }) => {
    const [secondsLeft, setSecondsLeft] = useState(PHOTO_COUNTDOWN_SECONDS);
    useEffect(() => {
        if (secondsLeft <= 0) {
            onComplete?.()
            return;            
        }

        const timeoutId = setTimeout(() => {
            setSecondsLeft(seconds => seconds - 1);
        }, INTERVAL_MILLISECONDS);

        return () => clearTimeout(timeoutId);
    }, [secondsLeft, onComplete]);

    return <div className="countdown" aria-live="polite">{`${secondsLeft}`}</div>;
}

