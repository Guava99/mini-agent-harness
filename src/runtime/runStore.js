const runs=[];
function saveRun(run){
    runs.push({...run});

}
function getByHistory(){
    return runs;
}
function getRunById(runId){
    return runs.find(run=>run.id===runId);
}
export {saveRun,getByHistory,getRunById};463146