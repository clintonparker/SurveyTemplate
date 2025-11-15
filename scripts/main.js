// Main high-level survey logic
import { getOrCreateParticipantID, downloadDataAsCSV } from "./utils/helper.js";
// Survey content is stored in timeline.js
import { timeline } from "./timeline.js";
import { getOnGoingFlag, setOnGoingFlag } from "./utils/onGoingFlag.js";


const participantID = getOrCreateParticipantID();
console.log("Participant ID is:", participantID);
// Replace false with true to download results of survey on local computer
const DOWNLOAD_ON_FINISH = false 

// Survey initialization on content loading.
window.addEventListener('DOMContentLoaded', () => {
    window.jsPsych = initJsPsych({on_finish: () => on_finish_js_psych()}); 
    jsPsych.data.addProperties({ participantID });
    setOnGoingFlag(true);
    jsPsych.run(timeline);
  }
);
// Prevent user from accidental leaving the page
window.addEventListener('beforeunload', (event) => {
  if (!getOnGoingFlag()) return;
  event.preventDefault(); 
  event.returnValue = ''; 
});

// Downloads results of experiment if DOWNLOAD_ON_FINISH is set true
function on_finish_js_psych () {
    setOnGoingFlag(false);
    if (DOWNLOAD_ON_FINISH) downloadData();
}

function downloadData() {
  const csvData = jsPsych.data.get().csv();
  const filename = "survey_data_" + Date.now() + ".csv";
  downloadDataAsCSV(csvData, filename);
  jsPsych.data.displayData();
}