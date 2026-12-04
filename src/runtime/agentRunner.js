// import callModel from "../models/mockModel.js";
// import toolRegistry from "../tools/registry.js";
// import executeTool from "../tools/executor.js";
// import { 
//     createInitialMessages,
//     addAssistantToolCall,
//     addToolResult,
//     getContext
// }from"../context/contextManager.js";    
// async function runAgent(task){
//   const messages=createInitialMessages(task);
//     for(let step=0;step<5;step++){
//         console.log(`Agent step:${step+1}`);
//         // const response=await callModel(messages);
//         const context=getContext(messages);
//         const response=await callModel(context);
//         console.log("Model response:",response);
//         if(response.type === "final"){
//             return response.content;
//         }
//         if (response.type==="tool_call"){
//             // const tool=toolRegistry[response.name];
//              addAssistantToolCall(messages, response);

//           const result = await executeTool(
//         response.name,
//         response.arguments
//     );

//     addToolResult(messages, response.name, result);
        
//         if(!tool){
//             throw new Error("Unknown tool");
//         }
//         if(!tool.validate(response.arguments)){
//             throw new Error("Invalid tool arguments");
//         }
//           addAssistantToolCall(messages, response);

//          const result = await tool.execute(response.arguments);

//          addToolResult(messages, response.name, result);
//     }
// }
// throw new Error("Maximum step reached");
// }
// export default runAgent;

import callModel from "../models/mockModel.js";
import executeTool from "../tools/executor.js";

import {
    createInitialMessages,
    addAssistantToolCall,
    addToolResult,
    getContext
} from "../context/contextManager.js";

async function runAgent(task) {
    const messages = createInitialMessages(task);

    for (let step = 0; step < 5; step++) {
        console.log(`Agent step: ${step + 1}`);

        const context = getContext(messages);
        const response = await callModel(context);

        console.log("Model response:", response);

        if (response.type === "final") {
            return response.content;
        }

        if (response.type === "tool_call") {
            addAssistantToolCall(messages, response);

            const result = await executeTool(
                response.name,
                response.arguments
            );

            addToolResult(messages, response.name, result);
        }
    }

    throw new Error("Maximum steps reached");
}

export default runAgent;
