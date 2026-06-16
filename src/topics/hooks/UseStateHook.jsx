import { useState } from "react"
import Child from "./Child"

const UseStateHook=()=>{
    // top level
    //! const [initial values, update function]=useState(initial value)
    const[count,setCount]=useState(0)
    const updateCount=()=>{
        setCount(count+1)
    }
    console.log("parent component");
    

    // const data=useState()
    // const nestedFun=()=>{
    //     // sub level
    // }
    return(
        <div>
            <h1>UseStateHook</h1>
            <h1>{count} </h1>
            <Child/>
            <button onClick={updateCount}>Update</button> 
        </div>
    )
}
export default UseStateHook