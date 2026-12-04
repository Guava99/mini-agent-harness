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
async function main(){
    try{
        const result=await runAgent(
            "Calculate 25 multiplied by40"
        );
        console.log("\n Final Answer:",result);

    }catch(error){
        console.error("Agent Error",error.message);
    }
}
main();