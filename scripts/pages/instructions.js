const instructions1 = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h2><center>Instructions</center></h2>
    <p>You will complete a series of tasks in which you need to form sentences by dragging words into the appropriate slots. On each screen, you will first see an image and hear an introductory audio clip for context. Based on this audio, you will fill the empty slots with words from the word bank to create the most natural sentence for the given situation. You must fill in all the slots before moving on to the next task.</p> <p>If you want to restart the task, click the <b>“🔄Reset”</b> button. When you are satisfied with your sentence, click the <b>“Continue➡️”</b> button to go to the next page. There are no right or wrong answers; simply create the sentence that you would naturally say in this situation.</p>
  `,
  choices: ['Continue'],
  record_data: false
};

const instructions2 = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <p><strong>Additional Instructions</strong> Use this page as an additional instructions.</p>
    <p>Before the experiment begins you will answer to one practice question to get used to the format.</p>
  `,
  choices: ['Continue'],
  record_data: false
};

export const instructions = [
  instructions1,
  instructions2
]