function validateExecution({ workflowSnapshot, output }) {
  const requiredOutputs = Array.isArray(workflowSnapshot?.requiredOutputs)
    ? workflowSnapshot.requiredOutputs
    : [];

  const missingFields = requiredOutputs.filter((field) => output == null || output[field] === undefined);

  return {
    valid: missingFields.length === 0,
    missingFields
  };
}

module.exports = { validateExecution };
