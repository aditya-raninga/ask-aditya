// A factual career sequence should stay consistent across wording variations.
export const rbcCareerAnswer = 'I first joined RBC’s Engineering, Architecture & Innovation group on contract in October 2025. Through February 2026, I led three Agile squads on mainframe modernization and application security, coordinating 18+ specialists and working with partners including IBM and Octopus Deploy.\n\nI returned on contract in June 2026 and moved into full-time employment in October 2026. In that second engagement, my scope covers a $200M enterprise AI and technology transformation portfolio across 15+ initiatives and nine lines of business.';

export function asksRbcChronology(question) {
  return /\brbc\b|royal bank/i.test(question)
    && /join|return|first|contract|full[ -]?time|\bfte\b|permanent|transition|career|progression/i.test(question)
    && !/why|reason|decid|motiv|performance/i.test(question);
}
