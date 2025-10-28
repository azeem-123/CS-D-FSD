import { useState } from "react";

function greeting(){
    const [message, setmassage] = useState("Hello azeem");


function changemessage(){
    setmassage("you clicked the buttobn");
}
return(
    <div>
        <h2>message</h2>
        <button on onClick={changemessage}>click me</button>
    </div>
);
}