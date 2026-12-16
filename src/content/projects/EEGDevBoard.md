---
title: EEG Dev Board
summary: Personal Project 
year: "01 - 03/2026"
previewNote: I have worked on EEG experiments and translated EEG data into different modalities, however, these projects were reliant on externally purchased boards. How does EEG work, and how can I tailor it to my own projects? This work was a learning exercise with electronics and PCB making to understand the fundamental engineering that makes EEG and BCI related projects possible.
cardNote: What actually is EEG and can I make this sensor myself? 
order: 3
featured: true
contributors: Philip Li Chun Hong; Ng Yui Hin
stills:
  - /portraits/EEG1.png
  - /portraits/EEG2.jpeg  
  - /portraits/EEG3.jpeg  
  - /portraits/EEG4.jpeg  
  - /portraits/EEG5.jpeg
---

<h2>Context</h2>
<p>
  EEG boards are often quite expensive, and are restricted to lower channel counts usually not more than 16, making it hard
  to perform independent data acquisition and testing that is robust. My past experience had been with OpenBCI Cyton,
  which had a limit of 8 channels.
</p>

<p>
  Without having prior electrical engineering knowledge, I decided to learn the fundamentals of circuits, and reference the development of
  an EEG board based on OpenBCI's open-source schematics.
</p>

<div class="img-row--height-match img-row--xlarge">
  <img src="/portraits/openbci.png" alt="OpenBCI Cyton EEG board" />
  <img src="/portraits/EEG4.jpeg" alt="OpenBCI headset in use" />
</div>

<h2>Process</h2>
<h3>Overwhelming notations</h3>
<p>
  It took me more than a month to understand the reference schematics, and be able to break it down into independent functional components, such as the ADC and instrumentation amplifiers, 
  and recreate it through EasyEDA, which was adopted as they had direct order services with factories.
</p>
<img class="centered spread" src="/portraits/S.png" alt="Reference schematic breakdown" />
<p>
  I failed to create anything productive from this, as I had realised, it had quite a few errors, and I could have just directly used an ADS129X series
  integrated chip that had dedicated internal circuitry for biodata acquisition purposes.
</p>

<h3>ADS1298 V1</h3>
<p>
  I opted for the ADS1298, an 8-channel biosensing IC designed for EMG and ECG purposes. It was a great testing board for me to see if 
  my circuitry had gone horribly bad or not.
</p>

<div class="img-row--height-match img-row--xlarge">
  <img src="/portraits/S1.png" alt="ADS1298 board layout" />
  <img src="/portraits/EEG1.png" alt="ADS1298 prototype board" />
</div>
<div class="img-row--height-match img-row--xlarge">
  <img src="/portraits/EEG11.JPG" alt="Board assembly" />
  <img src="/portraits/EEG3.jpeg" alt="Prototype testing" />
</div>

<p>
  ADS1298 was excellent for learning my soldering skills, which destroyed 1-2 ICs initially. However the ADS1298 was not designed well for EEG data collection,
  which compared to the 1299, has tiny signals due to limited gain, and strong noise that overpowers weaker signals.
</p>

<h3>ADS1298 V2 with external programmable-gain-amplifiers</h3>
<p>
  I challenged myself to work with the ADS1298 instead of purchasing the expensive 1299, by adding 4 INA333, which are programmable-gain-amplifiers that can 
  reduce the limitation of the 1298 with the signal size.
</p>

<div class="img-row--height-match img-row--xlarge">
  <img src="/portraits/S2.png" alt="ADS1298 V2 schematic" />
  <img src="/portraits/EEG6.png" alt="ADS1298 V2 board overview" />
</div>

<div class="img-row--height-match img-row--xlarge">
  <img src="/portraits/EEG21.jpeg" alt="ADS1298 V2 board detail" />
  <img src="/portraits/EEG2.jpeg" alt="ADS1298 V2 assembly" />
  <video data-loop src="/portraits/EEG23.MOV" muted loop playsinline autoplay preload="metadata" aria-label="ADS1298 V2 prototype"></video>
</div>

<p>
  Signal quality was poorer than expected. I had intended to use Cephalus to acquire the data, but by then the platform was not mature. In addition,
  there was a miswiring with the accelerometer, and improving the external housing would most likely improve acquired data quality as well as the current version
  induced much tension and movement.
</p>