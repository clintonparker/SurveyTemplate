// This file contains mid-level logic to upload results from questionaire to firebase storage. 
// Feel free to use these methods, but beware that these may not be applicable for your use case. 
import { uploadTrials, uploadQuestionaire } from "./methods.js";

const escapeCSVValue = (value) => {
    if (value === null || value === undefined) {
        return '';
    }
    const stringValue = String(value);
    if (stringValue.includes(',') || stringValue.includes('\n') || stringValue.includes('"')) {
         return '"' + stringValue.replace(/"/g, '""') + '"';
    }
    
    return stringValue;
};
  
function convertResultsToCSV(results) {
  if (!results) {
    return '';
  }

  const allKeys = new Set();
  results.forEach(row => {
    if (row && typeof row === 'object') {
      Object.keys(row).forEach(key => allKeys.add(key));
    }
  });
  
  const headers = Array.from(allKeys);
  
  let csvContent = headers.map(escapeCSVValue).join(',') + '\n';
  
  results.forEach(row => {
    if (row && typeof row === 'object') {
      const rowValues = headers.map(header => {
        if (typeof header === 'object' && header !== null) {
            return escapeCSVValue(JSON.stringify(header));
        }
        return escapeCSVValue(row[header]);
      } );
      csvContent += rowValues.join(',') + '\n';
    }
  });
  console.log("CSV Content:", csvContent);
  return csvContent;
}


function filterDataForUpload(data, unwantedKeys) {
    const cleanedData = data.map(entry => {
        const filtered = {};
        for (const key in entry) {
            if (!unwantedKeys.includes(key)) {
            filtered[key] = entry[key];
            }
        }
        return filtered;
    });
    return cleanedData;
}


export function uploadTrialData(participantID) {
  return {
    type: jsPsychCallFunction,
    func: () => {
        let data = jsPsych.data.get();
         if (!data || data.count() === 0) {
            console.error("No data to upload.");
            return;
        }

        const allData = data.values();
        console.log("Raw Data:", allData);

        let trials = allData.filter(entry => entry.trial_type === "html-keyboard-response");
        trials = filterDataForUpload(trials, ['plugin_version', 'trial_type']);
        console.log("Filtered Trials Data:", trials);
        const trialsCsv = convertResultsToCSV(trials)

        uploadTrials(participantID, trials, trialsCsv);

        jsPsych.data.reset();
    },
    record_data: false
  };
}

export function uploadQuestionaireData(participantID) {
  return {
    type: jsPsychCallFunction,
    func: () => {
        let data = jsPsych.data.get();
        if (!data || data.count() === 0) {
            console.error("No data to upload.");
            return;
        }

        const allData = data.values();
        console.log("Raw Data:", allData);
        
        uploadQuestionaire(participantID, allData);

        jsPsych.data.reset();
    },
    record_data: false
  };
}