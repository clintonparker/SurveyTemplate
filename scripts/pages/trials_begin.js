export const trials_begin = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h1><strong><center>Start of the survey</center></strong></h1>
    <p>You are ready to start the survey</p>
    <p>Press «Continue» button to begin</p>
  `,
  choices: ['Continue'],
  record_data: false
};
