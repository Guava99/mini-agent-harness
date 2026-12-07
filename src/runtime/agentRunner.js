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
import{ createRunState,updateRunState} from "./runState.js";
import {
    createInitialMessages,
    addAssistantToolCall,
    addToolResult,
    getContext
} from "../context/contextManager.js";
import{ saveRun} from "./runStore.js";
import {logEvent} from "./eventLogger.js";
async function runAgent(task) {
    const run= createRunState(task);
    logEvent(run.id, "run_started", { task });
    const messages = createInitialMessages(task);
    console.log("Run started:",run);
    const MAX_STEPS = 5;
    try {
    for (let step = 0; step < MAX_STEPS; step++) {
        console.log(`Agent step: ${step + 1}`);

        const context = getContext(messages);
        const response = await callModel(context);
        logEvent(run.id,"model_response",{responseType:response.type});
        console.log("Model response:", response);

        if (response.type === "final") {
            updateRunState(run, "completed");
            logEvent(run.id,"run.completed");
            saveRun(run);
            console.log("Run completed:", run);
            return response.content;
        }  

        if (response.type === "tool_call") {
          updateRunState(run, "waiting");

          addAssistantToolCall(messages, response);

          logEvent(run.id, "tool.started", {
            toolName: response.name,
          });

          const result = await executeTool(response.name, response.arguments);

          logEvent(run.id, "tool.completed", {
            toolName: response.name,
            result,
          });

          addToolResult(messages, response.name, result);

          updateRunState(run, "running");
        } else {
          throw new Error("Unknown response type: " + response.type);
        }
    }

    throw new Error("Maximum steps reached");
}
catch (error) {
    updateRunState(run, "failed", error);
    logEvent(run.id, "run_failed", { error: error.message });
    saveRun(run);
    console.error("Run failed:", run);
    throw error;
}   
}
export default runAgent;
