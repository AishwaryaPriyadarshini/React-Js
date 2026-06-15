const Conditional_Rendering=()=>{
    //! conditional rendering
        // 1. ternary operator(condition ? true: false)
        // 2. short circuit logical AND (condition && true)- her only will return the truthy values 
        // 3. nullish operator (condition ?? true)- if the value is null or undefined if true or false then there will be no output (null || undefined ?? true)
        // 4. optional chaining (?) if getting null or undefined don't go with this method
        // 5. short circuit logical OR (variable = true || default)
    let status=0
    let value=100
    let res=value || 0
    console.log(res)
    return(
        <div>
            {
                status===true? <h1>😊happy</h1>: <h1>😔😔sad</h1>
            }
            {
                status && <h1>Happy 😊🙂</h1>
            }
            {
                status ?? <h1>HAPPY</h1>
            }
            {
                status.toUpperCase()
            }
        </div>
    )
}
export default Conditional_Rendering


