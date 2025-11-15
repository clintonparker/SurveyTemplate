// ✅ jsPsych v8+ compatible custom plugin

class ImageAudioDragDropPlugin {
  constructor(jsPsych) {
    this.jsPsych = jsPsych;
  }

  trial(display_element, trial) {
    const dropZonesLeft = Array(trial.spacesLeft).fill(`<div class="drop-zone"></div>`).join('');
    const dropZonesRight = Array(trial.spacesRight).fill(`<div class="drop-zone"></div>`).join('');

    const staticWordHTML = trial.staticWords.map(word =>
      `<div class="static-word">${word}</div>`
    ).join('');

    const wordBankHTML = trial.wordBank.map((item, i) =>
      `<div class="draggable-word" draggable="true" id="word_${i}" data-audio="${item.audio}">${item.word}</div>`
    ).join('');

    display_element.innerHTML = `
      <div id="trial-container">
        <div class="trial-top">
          <div class="trial-image-wrapper">
            <img src="${trial.image}" alt="main image" class="trial-image">
            <button id="play-audio-button">🔊 Воспроизвести аудио</button>
          </div>
        </div>
        <div class="trial-bottom">
          <div id="drop-container">
            ${dropZonesLeft}
            ${staticWordHTML}
            ${dropZonesRight}
          </div>
          <div id="word-bank">${wordBankHTML}</div>
          <div class="button-row">
            <button id="reset-button" type="button">Сбросить</button>
            <button id="submit-button" type="button" style="display: none;">Продолжить</button>
          </div>
        </div>
      </div>
    `;

    this.setupDragDrop(trial);

    const audioElement = trial.audio ? new Audio(trial.audio) : null;
    document.getElementById("play-audio-button").addEventListener("click", () => {
      if (audioElement) {
        audioElement.play().catch(err => console.warn("Failed to play trial audio:", err));
      }
    });

    document.getElementById("submit-button").addEventListener("click", () => {
      const dropZones = document.querySelectorAll(".drop-zone");
      const response = Array.from(dropZones).map(zone => {
        const child = zone.firstChild;
        return child ? child.textContent.trim() : null;
      });
      const trialData = {
        response: response.join(" "),
        noun: trial.noun,
        condition: trial.condition
      };
      this.jsPsych.finishTrial(trialData);
    });

    document.getElementById("reset-button").addEventListener("click", () => {
      const bank = document.getElementById("word-bank");
      document.querySelectorAll(".drop-zone").forEach(zone => {
        if (zone.firstChild) bank.appendChild(zone.firstChild);
      });
      this.updateSubmitButton();
    });
  }

  updateSubmitButton() {
    const filled = Array.from(document.querySelectorAll(".drop-zone"))
      .every(zone => zone.childNodes.length > 0);
    document.getElementById("submit-button").style.display = filled ? "inline-block" : "none";
  }

  setupDragDrop(trial) {
    const dropZones = document.querySelectorAll(".drop-zone");
    const wordBank = document.getElementById("word-bank");

    document.querySelectorAll('.draggable-word').forEach(word => {
      word.addEventListener('dragstart', (event) => {
        event.dataTransfer.setData('text', event.target.id);
      });

      word.addEventListener('click', () => {
        const firstEmpty = Array.from(dropZones).find(zone => zone.childNodes.length === 0);
        if (firstEmpty) {
          firstEmpty.appendChild(word);
          this.updateSubmitButton();
        }
        const audioSrc = word.getAttribute('data-audio');
        if (audioSrc) {
          const wordAudio = new Audio(audioSrc);
          wordAudio.play().catch(err => console.warn("Failed to play word audio:", err));
        }
      });
    });

    dropZones.forEach(zone => {
      zone.addEventListener('dragover', e => e.preventDefault());
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        const wordId = e.dataTransfer.getData('text');
        const wordEl = document.getElementById(wordId);
        if (zone.childNodes.length === 0) {
          zone.appendChild(wordEl);
          this.updateSubmitButton();
          const audioSrc = wordEl.getAttribute('data-audio');
          if (audioSrc) {
            const wordAudio = new Audio(audioSrc);
            wordAudio.play().catch(err => console.warn("Failed to play word audio (drop):", err));
          }
        }
      });
    });
  }
}
ImageAudioDragDropPlugin.info = {
  name: "image-audio-drag-drop",
  parameters: {
    image: { type: jsPsych.plugins.parameterType.STRING, default: null },
    speaker1: { type: jsPsych.plugins.parameterType.STRING, default: null },
    speaker2: { type: jsPsych.plugins.parameterType.STRING, default: null },
    audio: { type: jsPsych.plugins.parameterType.STRING, default: null },
    wordBank: { type: jsPsych.plugins.parameterType.OBJECT, default: [] },
    staticWords: { type: jsPsych.plugins.parameterType.OBJECT, default: [] },
    spacesLeft: { type: jsPsych.plugins.parameterType.INT, default: 0 },
    spacesRight: { type: jsPsych.plugins.parameterType.INT, default: 0 },
    noun: { type: jsPsych.plugins.parameterType.STRING, default: null },
    condition: { type: jsPsych.plugins.parameterType.STRING, default: null }
  }
};


// jsPsych.plugins['image-audio-drag-drop'] = ImageAudioDragDropPlugin;





// console.log("✅ image-audio-drag-drop plugin loaded");

// jsPsych.plugins["image-audio-drag-drop"] = (function () {

//   var plugin = {};

//   plugin.info = {
//     name: "image-audio-drag-drop",
//     parameters: {
//       image: { type: jsPsych.plugins.parameterType.STRING, default: null },
//       speaker1: { type: jsPsych.plugins.parameterType.STRING, default: null },
//       speaker2: { type: jsPsych.plugins.parameterType.STRING, default: null },
//       audio: { type: jsPsych.plugins.parameterType.STRING, default: null },
//       wordBank: { type: jsPsych.plugins.parameterType.OBJECT, default: [] },
//       staticWords: { type: jsPsych.plugins.parameterType.OBJECT, default: [] },
//       spacesLeft: { type: jsPsych.plugins.parameterType.INT, default: 0 },
//       spacesRight: { type: jsPsych.plugins.parameterType.INT, default: 0 },
//       noun: { type: jsPsych.plugins.parameterType.STRING, default: null },
//       condition: { type: jsPsych.plugins.parameterType.STRING, default: null }
//     }
//   };

//   plugin.trial = function (display_element, trial) {
//   const dropZonesLeft = Array(trial.spacesLeft).fill(`<div class="drop-zone"></div>`).join('');
//   const dropZonesRight = Array(trial.spacesRight).fill(`<div class="drop-zone"></div>`).join('');

//   const staticWordHTML = trial.staticWords.map(word =>
//     `<div class="static-word">${word}</div>`
//   ).join('');

//   const wordBankHTML = trial.wordBank.map((item, i) =>
//     `<div class="draggable-word" draggable="true" id="word_${i}" data-audio="${item.audio}">${item.word}</div>`
//   ).join('');

//   display_element.innerHTML = `
//     <div id="trial-container">

//       <!-- Top layout -->
//       <div class="trial-top">
//         <div class="trial-image-wrapper">
//           <img src="${trial.image}" alt="main image" class="trial-image">
//           <button id="play-audio-button">🔊 Воспроизвести аудио</button>
//         </div>
//       </div>

//       <!-- Bottom layout -->
//       <div class="trial-bottom">
//         <div id="drop-container">
//           ${dropZonesLeft}
//           ${staticWordHTML}
//           ${dropZonesRight}
//         </div>
//         <div id="word-bank">${wordBankHTML}</div>
//         <div class="button-row">
//           <button id="reset-button" type="button">Сбросить</button>
//           <button id="submit-button" type="button" style="display: none;">Продолжить</button>
//         </div>
//       </div>

//     </div>
//   `;

//   setupDragDrop(); // ⬅ defined below

//   // 🎵 Play top audio
// const audioElement = trial.audio ? new Audio(trial.audio) : null;
// document.getElementById("play-audio-button").addEventListener("click", () => {
//   if (audioElement) {
//     audioElement.play().catch((err) => {
//       console.warn("Failed to play trial audio:", err);
//     });
//   } else {
//     console.warn("No trial audio file provided.");
//   }
// });


//   // 🧠 Submit logic
//   document.getElementById("submit-button").addEventListener("click", () => {
//     const dropZones = document.querySelectorAll(".drop-zone");
//     const response = Array.from(dropZones).map(zone => {
//       const child = zone.firstChild;
//       return child ? child.textContent.trim() : null;
//     });

//     const trialData = {
//       response: response.join(" "),
//       noun: trial.noun,
//       condition: trial.condition
//     };

//     jsPsych.finishTrial(trialData);
//   });

//   // 🔁 Reset logic
//   document.getElementById("reset-button").addEventListener("click", () => {
//     const bank = document.getElementById("word-bank");
//     document.querySelectorAll(".drop-zone").forEach(zone => {
//       if (zone.firstChild) bank.appendChild(zone.firstChild);
//     });
//     updateSubmitButton();
//   });

//   function updateSubmitButton() {
//     const filled = Array.from(document.querySelectorAll(".drop-zone")).every(zone => zone.childNodes.length > 0);
//     document.getElementById("submit-button").style.display = filled ? "inline-block" : "none";
//   }

//   function setupDragDrop() {
//     const wordBank = document.getElementById("word-bank");
//     const dropZones = document.querySelectorAll(".drop-zone");

//     document.querySelectorAll('.draggable-word').forEach(word => {
//       word.addEventListener('dragstart', (event) => {
//         event.dataTransfer.setData('text', event.target.id);
//       });

//       word.addEventListener('click', () => {
//         const firstEmpty = Array.from(dropZones).find(zone => zone.childNodes.length === 0);
//         if (firstEmpty) {
//           firstEmpty.appendChild(word);
//           updateSubmitButton();
//         }
//         const audioSrc = word.getAttribute('data-audio');
// if (audioSrc) {
//   const wordAudio = new Audio(audioSrc);
//   wordAudio.play().catch(err => {
//     console.warn("Failed to play word audio:", err);
//   });
// }

//       });
//     });


    
//     dropZones.forEach(zone => {
//       zone.addEventListener('dragover', e => e.preventDefault());
//       zone.addEventListener('drop', (e) => {
//         e.preventDefault();
//         const wordId = e.dataTransfer.getData('text');
//         const wordEl = document.getElementById(wordId);
//         if (zone.childNodes.length === 0) {
//           zone.appendChild(wordEl);
//           updateSubmitButton();
//           const audioSrc = wordEl.getAttribute('data-audio');
// if (audioSrc) {
//   const wordAudio = new Audio(audioSrc);
//   wordAudio.play().catch(err => {
//     console.warn("Failed to play word audio (drop):", err);
//   });
// }

//         }
//       });
//     });
//   }
// };



// return plugin;

// })();
