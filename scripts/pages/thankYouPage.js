import { clearParticipantID } from "../utils/helper.js";
import { setOnGoingFlag } from "../utils/onGoingFlag.js";

export const thankYouPage = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <div style="font-size: 1.5em; text-align: center; padding: 2em;">
      <p>The experiment is complete. Thank you for participating!</p> 
      <p>Please inform the researcher that you have finished.</p>
    </div>
  `,
  choices: ['Start over (as a new participant)'],
  on_finish: () => {
    clearParticipantID();
    setOnGoingFlag(false);
    window.location.reload();
  }
};

