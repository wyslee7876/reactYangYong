import { useState } from "react"


export default function Counter(){

    const [count, setCount] = useState(0)
    return(
        <div>
            <p>숫자: {count}</p>
            <button onClick={() => setCount(count-1)}>-1</button>
            <button onClick={() => setCount(count*2)}>x2</button>
            <button onClick={() => setCount(0)}>reset</button>
            <button onClick={() => setCount(count + Number(document.getElementById("input").innerHTML))}>입력한 숫자+</button>
            <input type="number" id="input"/>
        </div>
    )
}