
import toolRegistry from "./registry.js";
import checkPermission from "./permissionManager.js";
//sleep helper

function sleep(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

// function withTimeout(promise,ms){
//     let timer;
//     const timeoutPromise=new Promise((_,reject)=>{
//         timer=setTimeout(()=>{
//             reject(new Error("Operation timed out"));
//         },ms);  
// });
// return Promise.race([promise,timeoutPromise]).finally(()=>clearTimeout(timer));
//}
function withTimeout(tool, args, ms) {
    const controller = new AbortController();
    let timer;

    // Start tool execution and pass cancellation signal
    const executionPromise = Promise.resolve().then(() =>
        tool.execute(args, {
            signal: controller.signal
        })
    );

    // Create timeout
    const timeoutPromise = new Promise((_, reject) => {
        timer = setTimeout(() => {
            controller.abort();

            const error = new Error("Operation timed out");
            error.code = "TOOL_TIMEOUT";

            reject(error);
        }, ms);
    });

    // Whichever finishes first determines the result
    return Promise.race([
        executionPromise,
        timeoutPromise
    ]).finally(() => {
        clearTimeout(timer);
    });
}
async function executeWithRetry(tool,args,maxAttempts=3){
    for(let attempt=1;attempt<=maxAttempts; attempt++){
        try{
            return await withTimeout(tool,args,5000);
        }catch(error){
            console.log(`Attempt ${attempt} failed: ${error.message}`);
            if(error.code==="TOOL_TIMEOUT"){
                throw error;
            }
            if(attempt===maxAttempts){
                throw error;
            }
            await sleep(1000);
        }
    }
}
async function executeTool(toolName, args) {
    const tool = toolRegistry[toolName];

    // Check 1: Tool exists
    if (!tool) {
        throw new Error(`Unknown tool: ${toolName}`);
    }

    // Check 2: Permission
    checkPermission(tool);

    // Check 3: Validate arguments
    if (!tool.validate(args)) {
        throw new Error(`Invalid arguments for ${toolName}`);
    }

    console.log(`Executing tool: ${toolName}`);
    function sleep(ms){
        return new Promise(resolve => {setTimeout(resolve, ms);});
    }

    // const result = await withTimeout(tool.execute(args), 5000); // 5 seconds timeout
    const result = await executeWithRetry(tool, args, 3); // Retry up to 3 times

    console.log(`Tool completed: ${toolName}`);

    return result;
}


export default executeTool;
