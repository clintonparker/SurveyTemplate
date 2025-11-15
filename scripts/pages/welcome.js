export const welcome_screen = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h1><strong><center>Welcome!</center></strong></h1>
    <p>This website serves as a template for your surveys. Use this page as a welcoming page introducing your survery for users</p>
    <p>"Place your instructions here"</p>
  `,
  choices: ['Continue'],
  record_data: false
};
