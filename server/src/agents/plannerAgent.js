async function plan(workflowSnapshot) {
  const nodes = Array.isArray(workflowSnapshot?.nodes) ? workflowSnapshot.nodes : [];
  return {
    order: nodes.map((node) => node.id),
    confidence: nodes.length ? 0.88 : 0.5,
    note: nodes.length ? 'Planner inferred linear order from workflow nodes.' : 'Planner received empty workflow.'
  };
}

module.exports = { plan };
