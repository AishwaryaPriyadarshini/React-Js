// const Child=(props)=>{
//     console.log("Child File");
    
//     return(
//         <div>
//             <h1>Hello,{props.name}</h1>
//         </div>
//     )
// }

// const Child=({name="Deault User"})=>{
//     console.log("Child File");
    
//     return(
//         <div>
//             <h1>Hello,{name.toUpperCase()}</h1>
//         </div>
//     )
// }
// or
const Child=(props)=>{
    console.log("Child File");
    const{name="default value"}=props
    
    return(
        <div>
            <h1>Hello,{name.toUpperCase()}</h1>
        </div>
    )
}

export default Child