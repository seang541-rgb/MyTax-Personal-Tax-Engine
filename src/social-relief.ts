// Regular insured employment; extracted unchanged solely for the basic PCB estimate.
function insurableWage(salary: number) {
  if (salary <= 500) return salary;
  return Math.min(5950, Math.ceil(salary / 100) * 100 - 50);
}

export function annualSocialRelief(annualIncome: number) {
  return Math.min(
    350,
    Math.round(insurableWage(annualIncome / 12) * 0.007 * 1200) / 100,
  );
}
