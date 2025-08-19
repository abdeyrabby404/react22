import { useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0);

    const handleClick = () => {
        // const newCount = count+1;
        // setCount(newCount);

        // const newCount = count +1;
        const countNumber = count +1;
        setCount(countNumber)
    }

    const someStyle = {
        border: '2px solid Red',
        padding: '10px'
    }
    const btnStyle = {
        background: 'red'
    }
    return(
        <div style={someStyle}>
            <h3>Count: {count} </h3>
            <button onClick={handleClick} style={btnStyle}>Press for increasing value</button>
        </div>
    )
} 