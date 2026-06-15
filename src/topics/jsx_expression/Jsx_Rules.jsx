const Jsx_Rules=()=>{
    // we can write all js code 
    let username="Aishwarya"
    if (false){
        console.log("True block");  
    }else{
        console.log("False block");
    }
    let theme=false
    let arr=["Alpha","Beta","Gamma","theta","eta","sigma"]
    return(
        <div>
            {
                // jsx expression
                // we can access the js but we cant create the js

                // Rules
                // 1. We can't declare js variables but we can access it 
                // let remo="hii"

                // username="hii"

                // 2. We can't use conditional statements like if, if-else, else-if,switch
                // if(){}

                // 3. We can't use loops like for, while, do-while, for-in, for-of

                // 4. we can't declare a function 
                // 5. we can't render a object. like we can't direct call the object we have to call the object with keys.
            }
            <h1>Hello {username}</h1>

            <button>{theme?"light":"Dark"}</button>

            <ol>
                {
                arr.map((ele)=>{
                    return <li>{ele}</li>
                })
            }
            </ol>
        </div>
    )
}
export default Jsx_Rules