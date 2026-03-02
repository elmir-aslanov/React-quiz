import { useState } from "react";

const Counter = () => {

    const [count, setCount] = useState(0);

  return (
    <div>
        <button onClick={()=>setCount((count)=> count+1)}>increment </button>
        <span onClick={()=>((count))}>Reset :{count}</span>
        <button onClick={()=>setCount((count)=> count-1)}>decrement </button>
    </div>
  )
}

export default Counter