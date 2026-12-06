function createRunState(task){
    return{
        id:crypto.randomUUID(),
        task:task,
        status:'running',
        startedAt: new Date(),
        completedAt:null,
        error:null
    };


}
function updateRunState(run,status,error=null){
    run.status=status;
    if (status === "completed" || status === "failed") {
        run.completedAt = new Date();
    }
    if(error){
        run.error=error.message;
    }
}
export{
    createRunState,
    updateRunState
};