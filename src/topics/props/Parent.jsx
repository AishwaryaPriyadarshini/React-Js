import Child from "./Child"
const Parent=()=>{
    console.log("Parent File");
    
    return(
        <div>
            <Child name="Aishwarya" />
            <Child name="Saina" />
            <Child name="Payal" />
            <Child  />
            <Child name="" />
        </div>
    )
}
export default Parent

//any datatype we can send in props

