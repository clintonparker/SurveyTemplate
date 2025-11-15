import { shuffleArray } from "../utils/helper.js";


const label_value_html = "<span>%s</span>";
const label_text = [
  "Абсолютно незнаком ",
  "Слышал пару-раз, но не использовал ",
  "Слышал пару-раз, однажды использовал ",
  "Часто слышал, но редко использовал ",
  "Полностью знаком",
]

for (let i = 0; i < label_text.length; i++) {
  label_text[i] += label_value_html.replace("%s", i + 1);
}
const baseOptions = { options: label_text, required: true };

const promptsAndNames = [
  ["diskavod", "disk_drive"],
  ["ǰoystik", "joystick"],
  ["skaner", "scanner"],
  ["laser", "laser"],
  ["turbina", "turbine"],
  ["kampresur", "compressor"],
  ["transformatur", "tranformer"],
  ["magnetron", "mangetron"],
  ["port", "port"],
  ["dinamik", "speaker"],
  ["karburatur", "carburetor"],
  ["amortizatur", "shock_absorber"],
  ["dvigatel", "engine"],
  ["šassi", "landing_gear"],
  ["vint", "propeller"],
  ["generatur", "generator"],
];

let questions = promptsAndNames.map(([prompt, name]) => ({
  prompt,
  name,
  ...baseOptions
}));

questions = shuffleArray(questions);

const half = Math.ceil(questions.length / 2);
const questions_part1 = questions.slice(0, half);
const questions_part2 = questions.slice(half);

const familiarity_page_1 = {
  type:  jsPsychSurveyMultiChoice,
  preamble: '<h2><center>Оценка Знакомости</center></h2>Пожалуйста, оцените следующие слова в зависимости от того, насколько они были вам знакомы до проведения этого эксперимента.<br>',
  questions: questions_part1,
  button_label: "Продолжить",
  scale_width: 400
};

const familiarity_page_2 = {
  type:  jsPsychSurveyMultiChoice,
  preamble: '<h2><center>Оценка Знакомости</center></h2>Пожалуйста, оцените следующие слова в зависимости от того, насколько они были вам знакомы до проведения этого эксперимента.<br>',
  questions: questions_part2,
  button_label: "Продолжить",
  scale_width: 400
};

export const familiarity_page = [
  familiarity_page_1,
  familiarity_page_2
];