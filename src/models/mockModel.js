async function callModel(messages){
    const lastMessage=messages[messages.length-1];
    // First model interaction
    if(lastMessage.role==="user"){
        return{
            type:"tool_call",
            name:"calculator",
            arguments:{
                a:25,
                b:40
            }
        };
    }
        //Model receives tool result 
        if(lastMessage.role==="tool"){
            return{
                type:"final",
                content:`The answer is ${lastMessage.content}`
            };
        }
    }

export default callModel;