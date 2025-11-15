import { createTrial } from "../../utils/trial_template.js";

const trial_carburetorWhole = createTrial({
  image: "img/whole/1.png",
  audio: "audio/carburetor_whole.wav",
  wordBank: [
    { word: "zi", audio: "audio/zi.wav" },
    { word: "dam", audio: "audio/dam.wav" },
    { word: "partha", audio: "audio/partha.wav" }, 
    { word: "di", audio: "audio/di.wav" },
    { word: "mā", audio: "audio/maa.wav" },
  ],  
  staticWords: ["Yid", "karburator", "dis", "qimmat."],
  spacesLeft: 0,
  spacesRight: 3,
  noun: "carburetor",
  condition: "part"
});

const trial_shockAbsorberWhole = createTrial({
  image: "img/whole/2.png",
  audio: "audio/shock_absorber_whole.wav",
  wordBank: [
    { word: "ima", audio: "audio/ima.wav" },
    { word: "čisum", audio: "audio/chisum.wav" },
    { word: "lům", audio: "audio/lum.wav" }, 
    { word: "di", audio: "audio/di.wav" },
    { word: "dam", audio: "audio/dam.wav" },
  ],  
  staticWords: ["Šič"],
  spacesLeft: 0,
  spacesRight: 3,
  noun: "shock_absorber",
  condition: "whole"
});

const trial_diskDriveWhole = createTrial({
  image: "img/whole/3.png",
  audio: "audio/disk_drive_whole.wav",
  wordBank: [
    { word: "mā zi", audio: "audio/mazi.wav" },
    { word: "ačath", audio: "audio/achath.wav" },
    { word: "mā xa", audio: "audio/maxa.wav" }, 
    { word: "di", audio: "audio/di.wav" },
    { word: "dam", audio: "audio/maa.wav" },
  ],  
  staticWords: ["Aǰab", "qimmat."],
  spacesLeft: 0,
  spacesRight: 3,
  noun: "shock_absorber",
  condition: "whole"
});

const trial_joystickWhole = createTrial({
  image: "img/whole/4.png",
  audio: "audio/joystick_whole.wav",
  wordBank: [
    { word: "az kā", audio: "audio/azka.wav" },
    { word: "zox̌t", audio: "audio/zoxht.wav" },
    { word: "xūd", audio: "audio/xud.wav" }, 
    { word: "di", audio: "audio/di.wav" },
    { word: "dam", audio: "audio/dam.wav" },
  ],  
  staticWords: ["Tut"],
  spacesLeft: 0,
  spacesRight: 3,
  noun: "shock_absorber",
  condition: "whole"
});

export const wholeItems = [
  trial_carburetorWhole,
  trial_shockAbsorberWhole,
  trial_diskDriveWhole,
  trial_joystickWhole
];
