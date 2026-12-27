# foto-booth
thermal receipt printed photos

This is the UI for the part of my thermal reciept photobooth. It is made using react. 
To run it:
1. cd my-react-app
2. npm run dev

I have made it so that to edit the font, background color, or text color, you just need to edit what is in the root in App.css.

To edit the text, there are constants in App.jsx, Timer.jsx, and copiesOption.jsx that can be changed. 

This project isn't techincally completed as of right now, as I still have to connect the UI in here to the camera, as well as the printer. If you wanted to make an online photobooth using this, all you need to change is to activate the camera during phototaking, takes a picture when the timer hits 0 and change printing to return the photos taken.
