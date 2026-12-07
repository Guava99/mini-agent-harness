
const events = [];

function logEvent(runId,type,details={}){
    const event={
        runId,
        type,
        timestamp:new Date().toISOString(),
        details
    };
    events.push(event);
    console.log("Event logged:",event); 
    }
function getEvents(runId){
    return events.filter(event=>event.runId===runId);
}
export {logEvent,getEvents};