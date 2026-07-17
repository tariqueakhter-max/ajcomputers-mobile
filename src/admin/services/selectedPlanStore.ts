let selectedPlan: any = null;

export function setSelectedPlan(plan: any) {
  selectedPlan = plan;
}

export function getSelectedPlan() {
  return selectedPlan;
}

export function clearSelectedPlan() {
  selectedPlan = null;
}