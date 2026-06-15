import React from 'react'

const Jsx_Task = () => {
    let str = "Hello Aishwarya";
    let num = 100;
    let bool = true;
    let arr = ["HTML", "CSS", "JavaScript", "React"];
    let obj = {
        name: "Aishwarya",
        city: "Bhubaneswar"
    };
    return (
        <div>
            
            <h3>String: {str}</h3>
            <h3>Number: {num}</h3>
            <h3>Boolean: {bool ? "True" : "False"}</h3>
            <h3>Array: {arr.join(", ")}</h3>
            <h3>Object Name: {obj.name}</h3>
            <h3>Object City: {obj.city}</h3>
        </div>
    )
}

export default Jsx_Task

