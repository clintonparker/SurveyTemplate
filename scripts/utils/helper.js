// This file contains helper functions to keep main logic clean.
export function shuffleArray(array) {
  return array
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
};

export function range(start, end, step = 1, toStr = false) {
  const result = [];
  for (let i = start; i < end; i += step) {
    result.push(toStr ? i.toString() : i);
  }
  return result;
}



function generateShortID(length = 8) {
  return [...crypto.getRandomValues(new Uint8Array(length))]
    .map(b => b.toString(36).padStart(2, '0'))  // base36 (0-9, a-z)
    .join('')
    .slice(0, length);
}


export function getOrCreateParticipantID() {
  let id = localStorage.getItem('participantID');
  if (!id) {
    id = generateShortID(); 
    localStorage.setItem('participantID', id);
  }
  return id;
}

export function clearParticipantID() {
  localStorage.removeItem('participantID');
}

export function downloadDataAsCSV(csvData, filename) {
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log("Data uploaded and CSV file created.");
}