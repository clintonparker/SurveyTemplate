import { shuffleArray } from "./utils/helper.js";
// This is low level function that generates trials. 
// Please keep structure of your trials content as specified in arguments below.
// Since this script relies on ID. Use unique IDs for your trials
export function createTrial(
  { 
    id, 
    noun,
    type, 
    staticWords, 
    wordBank, 
    speaker
  }) 
{
  const voiceIcon = "assets/misc/voice.png";
  const image_url = `assets/trials/img/${type}/${id}.png`;
  const mainAudio = `assets/trials/audio/${type}/${id}/conv.wav`;
  const promptAudio = `assets/trials/audio/${type}/${id}/prompt.wav`;

  const speakerLeft = `assets/misc/${speaker.split(",")[0]}.png`
  const speakerRight = `assets/misc/${speaker.split(",")[1]}.png`


  let wordBankUrl = {}
  wordBank = shuffleArray(wordBank.split(',').map(word => word.trim()));
  for (const word of wordBank) {
    let wavUrl = word.replace(/\s+/g, '');
    wordBankUrl[word] = `assets/trials/audio/${type}/${id}/bank/${wavUrl}.wav`;
  }

  const dropZonesRight = Array(3).fill(`<div class="drop-zone"></div>`).join('');
  
  staticWords = staticWords.split(' ').map(word => word.trim());
  const staticWordHTML = staticWords.map(word =>
    `<div class="static-word">${word}</div>`
  ).join('');

  const wordBankHTML = Object.entries(wordBankUrl).map(([word, audio], i) =>
    `<div class="draggable-word" draggable="true" id="word_${i}" data-audio="${audio}">${word}</div>`
  ).join('');
  

  return {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `
  <div id="trial-container">
    <div class="trial-top">
      <div class="trial-image-wrapper">
        <img src="${image_url}" alt="main image" class="trial-image">
      </div>

      <div class="characters-and-audio">
        <div class="character-row">
        <div class="character">
          <img src="${speakerLeft}" alt="Character 1" class="char-img" id="char1">
          <img src="${voiceIcon}" class="voice-icon" id="voice1">
        </div>

        <div class="character reverse">
          <img src="${speakerRight}" alt="Character 2" class="char-img" id="char2">
          <img src="${voiceIcon}" class="voice-icon" id="voice2">
        </div>
      </div>
      <button id="play-audio-button">🔊 Play audio</button>
   </div>
  </div>

  <!-- Bottom layout -->
  <div class="trial-bottom">
     <div id="drop-container">
        <div class="static-word-container">
            ${staticWordHTML}
        </div>
        <div class="drop-zone-container">
            ${dropZonesRight}
        </div>
    </div>
     
    <div id="word-bank">${wordBankHTML}</div>
      <div class="button-row">
        <button id="reset-button" type="button">🔄 Reset</button>
        <button id="submit-button" type="button" style="display: none;">Continue ➡️</button>
      </div>
    </div>
  </div>`,
    choices: [],
    on_load: function () {
      setupDragDrop();

      const main = new Audio(mainAudio);
      const prompt = new Audio(promptAudio);
      const playButton = document.getElementById("play-audio-button");
      const promptBlock = document.querySelector(".trial-bottom");

      // Temporarily visible for debugging
      // promptBlock.style.visibility = "visible";

        playButton.addEventListener("click", () => {
          main.play();
          main.addEventListener("ended", () => {
            promptBlock.style.visibility = "visible";
            setTimeout(() => { prompt.play();}, 100); 
          });
        });
    }, 
    data: { noun, type }
  };
}

function setupDragDrop() {
  const wordBank = document.getElementById("word-bank");
  const dropZones = document.querySelectorAll(".drop-zone");
  const submitButton = document.getElementById("submit-button");

  document.querySelectorAll('.draggable-word').forEach(word => {
    word.addEventListener('dragstart', (event) => {
      event.dataTransfer.setData('text', event.target.id);
    });
  
    word.addEventListener('click', () => {
      // Move word to first empty drop zone
      const firstEmpty = Array.from(dropZones).find(zone => zone.childNodes.length === 0);
      if (firstEmpty) {
        firstEmpty.appendChild(word);
        updateSubmitButton();
        firstEmpty.style.width = word.offsetWidth + 2 + 'px';
      }
  
      // ✅ Play audio associated with this word
      const audioSrc = word.getAttribute('data-audio');
      if (audioSrc) {
        const audio = new Audio(audioSrc);
        audio.play();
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
        updateSubmitButton();
        console.log("Word dropped:", wordEl.textContent);
        // Play audio
        const audioSrc = wordEl.getAttribute('data-audio');
        if (audioSrc) {
          const audio = new Audio(audioSrc);
          audio.play();
        }
      }
    });
  }); 


  

  // Reset button
  document.getElementById("reset-button").addEventListener("click", () => {
    document.querySelectorAll('.draggable-word').forEach(word => wordBank.appendChild(word));
    dropZones.forEach(zone =>{
      zone.innerHTML = '';
      zone.style.width = "30%"; // Reset width
    } );
    updateSubmitButton(); // Re-hide button
  });

  // ✅ Show/hide the submit button
  function updateSubmitButton() {
    const allFilled = Array.from(dropZones).every(zone => zone.childNodes.length > 0);
    submitButton.style.display = allFilled ? "inline-block" : "none";
  }


submitButton.addEventListener("click", () => {
  console.log("Submit button clicked");
  const dropZones = document.querySelectorAll(".drop-zone");
  const response = Array.from(dropZones).map(zone => {
    const child = zone.firstChild;
    return child ? child.textContent.trim() : null;
  });

  console.log("Calling jsPsych.finishTrial");
  jsPsych.finishTrial({
    response: response.join(" ")
  });
});



}
