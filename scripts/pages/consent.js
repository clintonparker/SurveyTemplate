const uni_logo_path = "assets/misc/logo.png"
export function createConsentForm(participantID) {
  return {
    type: jsPsychHtmlButtonResponse,
    stimulus: `
      <div style="text-align: center;">
        <img src=${uni_logo_path} alt="University logo" style="width: 100%; max-width: 400px;  margin-bottom: 20px;" />
      </div>
      <div style="text-align: left; max-width: 800px; margin: auto; font-size: 16px; line-height: 1.5;">
        
      <p>Your participant ID is: <strong>${participantID}</strong></p>

     <p>You are invited to take part in a survey titled <strong>“THE NAME OF YOUR SURVEY”</strong> The purpose of the project is PURPOSE
      
      <p>Participation in this project is completely voluntary and anonymous. Participants may refuse to take part in the experiment or withdraw at any time without any negative consequences.</p> 
      
      <p>To ensure confidentiality, you will not be asked to provide your full name, and your identity will be encoded using an alphanumeric code.</p> 
      
      
      <p><strong>For additional information about the study or if you have any questions, you may contact:</strong></p> 
      <p>YOUR CONTACT at <a href="mailto:YOUR EMAIL">YOUR EMAIL</a></p> 
      <p>or</p> 
      <p>ADDITIONAL CONTACT <a href="mailto:ADDITIONAL EMAIL">ADDITIONAL EMAIL</a></p> 
      <hr> 
      <p><strong>By clicking the button below, you confirm that you have read the participation information and voluntarily agree to take part in this study.</strong>
      </p>
      </div>
    `,
    choices: ['I agree to participate'],
    record_data: false
  }
};
