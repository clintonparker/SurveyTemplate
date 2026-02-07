# Survey template

This is the template for conducting surveys. 

In this template you can create a trials where users can listen to the dialogue, and based on the context from dialogue fill in the gaps by selecting words from provided word bank. 

## Pre-requisite

- This survey is based on **jspsych** framework. Follow the [link](https://www.jspsych.org/latest) to learn more. This repository include locally installed jspsych framework. You can leave it as it, or you can update jspsych. by deleting jspsych folder and updating it with the new one.

## How to launch?

* The website is using a ES6 import/export modules. It means that it may not launch properly without a webserver. I suggest you to download **python** if you don't have one, and run the following command to launch the webserver in console/terminal: `python -m http.server 8000`. Then open the browser and type [localhost:8000](http://localhost:8000) There you will observe your website runned locally

## How to update assets for trials?

The survey heavily relies on the folder names and the names of the assets in assets/trials folder. Please be careful when inserting your custom assets and check with the file `scripts/trial_template.js`. 

- All trial related assets should be stored inside `assets/trials` folder
- There are two types of folders/files inside `trials` folder: *examples* and *trials*
- Each folder/file contains another folder or file with the ID of the trial
- All assets with the same ID are related with one another. Please keep this principle in your custom assets as well

For example: 

`assets/trials/audio/trial/3` Folder contains all audio that is related to a trial with an ID **3.** 

It means that `assets/trials/img/trial/3.png` and `assets/trials/text/trial.js` config with ID 3 are all related. 

Keep trials ID unique.
