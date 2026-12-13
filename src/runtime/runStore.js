const runs = [];

function saveRun(run) {
  // runs.push({ ...run });
 runs.push(structuredClone(run));
}

function getRunHistory() {
  // return runs.map((run) => ({ ...run }));
  return structuredClone(runs);
}

function getRunById(runId) {
  const run = runs.find((run) => run.id === runId);

  // return run ? { ...run } : undefined;
  return run ? structuredClone(run) : undefined;
}

export { saveRun, getRunHistory, getRunById };
