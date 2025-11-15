// These are low-level functions to upload results to your server.
// Use your own backend here to upload results
// Results were prepared in payload variable for you
export function uploadTrials(participantID, trials, trialsCSV) {
  const payload = {
    participant_id: participantID,
    timestamp: "SERVER TIMESTAMP",
    trials: trials,
    trialsCSV: trialsCSV, 
  }
  console.log(`Gimmick function that uploads resulst of the trial to the server. ${payload}`)
}


export function uploadQuestionaire(participantID, questionaireData) {
  const payload ={
    participant_id: participantID,
    timestamp: "SERVER TIMESTAMP",
    questionaire: questionaireData
  }
  console.log(`Gimmick function that uploads results of the questionaire to the server. ${payload}`)
}