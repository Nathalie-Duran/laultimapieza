// Return a validated miss from a transaction. Throw its HTTP error after the
// member's attempt has been committed, so database rollback cannot undo it.
class ConfirmedFailure {
  constructor(error,trialScore){
    this.error=error;
    error.trialScore=trialScore;
  }
}

export function confirmedFailure(error,trialScore){
  return new ConfirmedFailure(error,trialScore);
}

export function unwrapTrialResult(result){
  if(result instanceof ConfirmedFailure)throw result.error;
  return result;
}
