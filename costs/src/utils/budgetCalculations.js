export function canAddService(totalBudget, currentCost, newServiceCost) {
  const updatedCost = parseFloat(currentCost) + parseFloat(newServiceCost);
  return updatedCost <= parseFloat(totalBudget);
}

export function calculateNewCostAfterAdd(currentCost, newServiceCost) {
  return parseFloat(currentCost) + parseFloat(newServiceCost);
}

export function calculateNewCostAfterRemove(currentCost, removedServiceCost) {
  const updatedCost = parseFloat(currentCost) - parseFloat(removedServiceCost);
  return updatedCost < 0 ? 0 : updatedCost;
}
