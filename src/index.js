// import "dotenv/config";
// import OpenAI from "openai";
// // Create API client
// const client=new OpenAI();
// async function askAI(){
//     try{
//         const response=await client.responses.create({
//             model:"gpt-5.5",
//             input:"Explain what is AI agent harness is in 3 sentences."
//         });
//         console.log(response.output_text);
//     }catch(error){
//         console.error("API error:",error.message);
//     }
// }
// askAI();
import runAgent from "./runtime/agentRunner.js";
import {getRunHistory,getRunById} from "./runtime/runStore.js";
import{getEvents} from "./runtime/eventLogger.js";

async function main(){
    try{
        const result=await runAgent(
            "Calculate 25 multiplied by40"
        );
        console.log("\n Final Answer:",result);
        console.log("\n Run History:",getRunHistory());
        const history = getRunHistory();
        history[0].status="hacked";
        console.log("Modified copy ",history[0].status);
        console.log("Original history",getRunHistory()[0].status);
        const latestRun = history[history.length - 1];

        console.log("\nEvent History:");
        console.log(getEvents(latestRun.id));
        // console.log(getEvents(runId));
        const runId=getRunHistory()[0].id;
        const selectedRun=getRunById(runId);
        console.log("Selected Run:",selectedRun);

    }catch(error){
        console.error("Agent Error",error.message);
    }
}
main();