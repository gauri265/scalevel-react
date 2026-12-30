import { useState } from "react"

export default function Count(){
    const[count, setCount]=useState(0)
    const total=count
    return(
        <>
        <button onClick={()=>setCount(count+1)}>Click</button>
        <p>Total: {total}</p>
        </>
    );
}