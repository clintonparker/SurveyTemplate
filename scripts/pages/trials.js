import { createTrial } from "../trial_template.js";

import { example_config } from "../../assets/trials/text/example.js";
import { trials_config } from "../../assets/trials/text/trial.js";

import { shuffleArray } from "../utils/helper.js";

let example_trials = [];
example_config.forEach(item => {
  example_trials.push(createTrial(item));
});

let main_trials = [];
trials_config.forEach(item => {
  main_trials.push(createTrial(item));
});


example_trials = shuffleArray(example_trials);
main_trials = shuffleArray(main_trials);

export const example = [
  ...example_trials
];

export const trials = [
  ...main_trials
];
