import Conditional_Rendering from "./topics/conditional_rendering/Conditional_Rendering";
import Fragments_Concept from "./topics/fragments/Fragment_Concept";
import UseStateHook from "./topics/hooks/UseStateHook";
import Jsx_Expression from "./topics/jsx_expression/Jsx_Expression";
import Jsx_Rules from "./topics/jsx_expression/Jsx_Rules";
import Jsx_Task from "./topics/jsx_expression/Jsx_Task";
import Props_Home from "./topics/props/Props_Home"
import PropsTask from "./topics/props/PropsTask";
import Props_With_Conditional from "./topics/props_conditional_rendering/Props_With_Conditional";
import User from "./topics/props_conditional_rendering/User";

const App=()=>{
    console.log("App File");
    
    return(
        <div id="App">
            {/* <Jsx_Expression/> */}
            {/* <Jsx_Rules/> */}
            {/* <Jsx_Task/> */}
            {/* <Props_Home/> */}
            {/* <PropsTask/> */}
            {/* <Conditional_Rendering/> */}
            {/* <Props_With_Conditional/> */}
            {/* <Fragments_Concept/> */}
            <UseStateHook/>
        </div>
    )
}
export default App