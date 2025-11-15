let questionCounter = 1; 

const questionairePage   = {
  type: jsPsychSurveyHtmlForm,
  preamble: '<h3 class="qpageheader"> Questionnaire</h3> <br> <br> You can ask user about their information here <br> <br>',
  html: `
    <div class="qdiv">
      <label class="qlabel"><strong>${questionCounter++}.</strong> Sex:</label><br>
      <select name="sex" class="qselect">
        <option value="" disabled selected>Select</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="no_answer">Prefer not to say</option>
      </select>
    </div>

    <div class="qdiv">
      <label class="qlabel"><strong>${questionCounter++}.</strong> Age range:</label><br>
      <select name="age" class="qselect">
        <option value="" disabled selected>Select</option>
        <option value="18-24">18–24</option>
        <option value="25-35">25–35</option>
        <option value="36-45">36–45</option>
        <option value="46-59">46–59</option>
        <option value="60+">60+</option>
      </select>
    </div>

    <div class="qdiv">
      <label class="qlabel"><strong>${questionCounter++}.</strong> Where were you born? (City/Town, Region, Country)</label><br>
        <div class="multitext">
          <input type="text" name="city" placeholder="city / town">
          <input type="text" name="region" placeholder="region">
          <input type="text" name="country" placeholder="country">
        </div>
    </div>
  `,
  button_label: "Continue"
};



export { questionairePage };