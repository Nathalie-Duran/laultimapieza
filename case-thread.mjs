import cases from './case-thread-data.json' with {type:'json'};
import {routeStageRoles} from './route-stage-roles.mjs';

// Called on the authenticated edition, once the active stage and house are known.
// Never send the rest of the editorial catalogue, the next scene or a partner-only source.
export function caseThread(story, index, role, materials) {
  const entry = cases[story.id];
  if (!entry || story.hour?.stages?.length !== entry.steps.length) return null;
  const step = entry.steps[index];
  if (!step) return null;
  const parts = step.parts || routeStageRoles(story.id,index) || entry.parts;
  const roles = role === 'A' || role === 'B' ? [role] : ['A','B'];
  const positions = roles.map(id => {
    const number = id === 'A' ? 1 : 2;
    const source = materials.find(item => item.role === id || item.role === number);
    return {role:id,task:parts[number-1],...(source?.label ? {source:source.label} : {})};
  });
  return {lead:step.previous || entry.opening,positions};
}
