// Initial pages with information for users
import { welcome_screen } from "./pages/welcome.js";
import { instructions } from "./pages/instructions.js";
import { createConsentForm } from "./pages/consent.js";
// Trials for the survey
import { practice_instructions } from "./pages/practice_instructions.js";
import { trials_begin } from "./pages/trials_begin.js";
import { trials, example } from "./pages/trials.js";
// Feedback from the user
import { feedback_question } from "./pages/feedback_page.js";
import { questionairePage } from "./pages/questionnaire.js";
import { thankYouPage } from "./pages/thankYouPage.js";
// Survey results upload script
import { uploadTrialData, uploadQuestionaireData } from './upload/upload_results.js';

import { getOrCreateParticipantID } from "./utils/helper.js";

const participantID = getOrCreateParticipantID();

const start = [
    welcome_screen,
    instructions,
    createConsentForm(participantID),
    practice_instructions,
    ...example,
]

const body = [
    trials_begin,
    ...trials,
    uploadTrialData(participantID)
]

const end = [
    feedback_question,
    questionairePage,
    uploadQuestionaireData(participantID),
    thankYouPage
];

export const timeline = [
    ...start,    
    ...body,
    ...end
];
