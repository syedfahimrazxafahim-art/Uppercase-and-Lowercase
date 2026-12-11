import { useState } from "react";
import './App.css'
function App () {
    const [text , setText] = useState ("")
    const [type , setType] = useState ("")
        const handleChange = (event) => {
            const inputValue = event.target.value
            setText (inputValue)
        }
        return(
            <>
           <h1>Text case converter</h1>
           <input type="text" value={text} onChange={handleChange} placeholder="Enter your text"/>
           <button onClick={() => setType ("Uppercase")}>Uppercase</button>
           <button onClick={() => setType ("Lowercase")}>Lowercase</button>
           <h3>result</h3>
           <p style={{textTransform:type}}>{text}</p>
            </>
        )
}
export default App