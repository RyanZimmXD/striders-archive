 import { useState } from 'react';
import '../App.css'
 
 function App(){
    const [data, setData] = useState(null);
    return(
      <div class="App">
        <div>
            NAME: TOLYK TARN
            <br />
            ENTITY CLASS: MORTAL
            <br />
            LETHALITY RATING: .07
        </div>
        <div>
            REWARD: TOKEN OF MINOR FAVOR
        </div>
        <br/>
        Warnings about the mortal, like if they have heavy gear in tech or poison darts.  Or if in order to dispose of them you have to get some ancient weapon from someone else.
        <br /><br />
        Turn in at to the leader of the Takrathal
      </div>
    );
}

export default App;