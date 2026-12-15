---
title: The Astravatar
summary: Studio Project - Augmented/Realities, HKU
year: "01 - 04/2025"
previewNote: What would our near future be like if augmented and extended realities become ubiqitious? Drawing inspiration from our desire to socially represent ourselves in social media, I ask, what if our minds could be physically represented as avatars? Using dry EEG from OpenBCI, a person's consciousness level is represented through AR, bridging technologies that are possible now with future speculation. 
cardNote: What if your mind has its own avatar?
order: 2
featured: true
contributors: Philip Li Chun Hong
stills:
  - /portraits/AA/AS1.jpg
  - /portraits/AA/A1.png
  - /portraits/AA/A2.png
  - /portraits/AA/A3.png
  - /portraits/AA/A4.png
  - /portraits/AA/A5.png
---

<img class="spread" src="/portraits/AA/A3.png" alt="The Astravatar, main spread." />

<h2>Context and Inquiry</h2>
<p>
    In a speculative era where everyone has the capability of wearing extended reality lenses easily,
    what does it mean to be true to yourself? Our current world is already populated with virtual personas and avatars,
    where it is common to don a curated personality for others to view. What if, instead of showcasing your facade,
    this speculative future is capable of accessing the inner you? Would you accept it? How would you coexist with yourself
    worn inside out?
</p>
<p>
    The Astravatar is a project that speculates a future where mental information is made visible through augmented reality,
    and is grounded on the scientific foundation of using electroencephalography (EEG) to obtain levels of consciousness,
    serving as the first step towards this hypothetical future.
</p>

<div class="spread">
  <img src="/portraits/AA/A1.png" alt="A1" />
</div>

<h2>Development and Exploration</h2>
<h3>EEG and levels of consciousness</h3>
<p>
    This project is based on EEG, a neuroimaging method that captures electric signals from the scalp. 
    With past experience with EEG data acquisition, I printed and used an OpenBCI headset, an open-source dry electrode EEG setup, in order to
    perform data collection. 
</p>

<p>
    EEG data does not directly indicate activity in lobes of the brain due to its low spatial resolution, but significant post-processing of data
    can improve the degree of interpretation. This project utilises a basic pre-processing pipeline, and mainly relies on
    the well-documented engagement index of band powers — <span class="math">β / (α + θ)</span> — to obtain inference of the levels of active consciousness (Pope, Bogart, &amp; Bartolome, 1995).
    Due to the limit of 8-channels with OpenBCI, the target electrodes were Fp1, Fp2, F3, F4, C3, C4, O1, O2 - areas of interest that have been commonly used in dry EEG spectral analysis studies.
</p>
<p class="reference">
    Pope, A. T., Bogart, E. H., &amp; Bartolome, D. S. (1995). Biocybernetic system evaluates indices of operator engagement in automated task.
    <em>Biological Psychology</em>, <em>40</em>(1–2), 187–195.
    <a href="https://doi.org/10.1016/0301-0511(95)05116-3">https://doi.org/10.1016/0301-0511(95)05116-3</a>
</p>

<div class="img-row--height-match">
  <img src="/portraits/AA/A6.jpg" alt="The Astravatar, A6." />
  <img src="/portraits/AA/A7.png" alt="The Astravatar, A7." />
  <img src="/portraits/AA/electrodes.jpg" alt="10/20 electrode placement." />
</div>

<h3>Data streaming and transformations</h3>
<p>
    To establish streaming stability, as well as to show a proof of concept that the data mediates changes in an external envrironment, the EEG
    data was streamed through Lab Streaming Layer (LSL) into a local Excel document, with the data being live streamed into
    Grasshopper by using GhExcel.
</p>

<div class="video-row--height-match">
  <video data-loop src="/portraits/AA/gh.mov" muted loop playsinline autoplay preload="metadata" aria-label="Grasshopper workflow"></video>
  <div class="video-clip-bottom">
    <video data-loop src="/portraits/AA/excel.mov" muted loop playsinline autoplay preload="metadata" aria-label="Excel workflow"></video>
  </div>
</div>

<p>
    The raw data was directly bridged with the size of an AR sphere.
</p>

<div class="prose-loops">
  <video class="loop" data-loop src="/portraits/AA/AR.mov" muted loop playsinline autoplay preload="metadata" width="960" height="540" aria-label="AR sphere, live EEG mapping"></video>
  <video class="loop" data-loop src="/portraits/AA/AR2.mov" muted loop playsinline autoplay preload="metadata" width="960" height="540" aria-label="AR sphere alternate view"></video>
</div>

<p>
    Was the connection really working? What if I manually controlled the size of the sphere with electromyography by flexing my arm muscles?
</p>

<div class="prose-loops">
  <video class="loop" data-loop src="/portraits/AA/EMG.mov" muted loop playsinline autoplay preload="metadata" width="960" height="540" aria-label="AR sphere, live EEG mapping"></video>
</div>


<h3>Setting up the avatar</h3>
<p>
    Moving beyond a sphere as visualisation, an avatar was conceptualised and modelled based on a popular video game Sky, 
    drawing on its plainess as an avatar for anyone to be able to juxtapose themselves on it.
</p>
<p>
    Beyond the avatar itself, neighbouring components were conceptualised and designed in Unity to act as environmental cues towards the incoming signals.
</p>

<div class="img-row--height-match img-row--compact">
  <img src="/portraits/AA/A9.png" alt="The Astravatar, A9." />
  <img src="/portraits/AA/A10.png" alt="The Astravatar, A10." />
  <img src="/portraits/AA/A11.png" alt="The Astravatar, A11." />
  <img src="/portraits/AA/A12.png" alt="The Astravatar, A12." />
</div>
<div class="img-row--height-match img-row--large">
  <img src="/portraits/AA/A8.jpg" alt="The Astravatar, A8." />
  <img src="/portraits/AA/A13.jpg" alt="The Astravatar, A13." />
</div>

<div class="prose-loops">
  <video class="loop" data-loop src="/portraits/AA/AR3.MP4" muted loop playsinline autoplay preload="metadata" width="960" height="540" aria-label="AR view 3"></video>
</div>

<h3>The Astravatar</h3>
<p>
    Proxy data was often used when testing out the stability of the AR projection of the final Astravatar form.
</p>

<div class="video-row--height-match">
  <video data-loop src="/portraits/AA/AR4.MP4" muted loop playsinline autoplay preload="metadata" aria-label="AR view 4"></video>
  <video data-loop src="/portraits/AA/AR5.mov" muted loop playsinline autoplay preload="metadata" aria-label="AR view 5"></video>
</div>

<p>
    7 total Astravatars were created - Sleep; Drowsy; Relaxed; Neutral; Alert; High Alert; Panic.
</p>

<p>
    <i>Disclaimer: In reality, the engagement index is unable to discretely separate the levels of consciousness into 7 categories. At best it indicates a coarse, 
    continuous arousal level, with lower values consistent with drowsiness and higher values with greater engagement.</i>
</p>

<div class="row row--4">
  <model-viewer src="/models/astravatar-sleep.glb" alt="Astravatar, sleep" camera-controls autoplay animation-name="Sleep" touch-action="pan-y" shadow-intensity="0.85"></model-viewer>
  <model-viewer src="/models/astravatar-drowsiness.glb" alt="Astravatar, drowsiness" camera-controls autoplay animation-name="Drowsiness" touch-action="pan-y" shadow-intensity="0.85"></model-viewer>
  <model-viewer src="/models/astravatar-relaxation.glb" alt="Astravatar, relaxation" camera-controls autoplay animation-name="Relaxation" touch-action="pan-y" shadow-intensity="0.85"></model-viewer>
  <model-viewer src="/models/astravatar-neutrality.glb" alt="Astravatar, neutrality" camera-controls autoplay animation-name="Neutrality" touch-action="pan-y" shadow-intensity="0.85"></model-viewer>
</div>
<div class="row row--3">
  <model-viewer src="/models/astravatar-alert.glb" alt="Astravatar, alert" camera-controls autoplay animation-name="Alert" touch-action="pan-y" shadow-intensity="0.85"></model-viewer>
  <model-viewer src="/models/astravatar-hyperalert.glb" alt="Astravatar, hyperalert" camera-controls autoplay animation-name="HyperAlert" touch-action="pan-y" shadow-intensity="0.85"></model-viewer>
  <model-viewer src="/models/astravatar-panic.glb" alt="Astravatar, panic" camera-controls autoplay animation-name="Panic" touch-action="pan-y" shadow-intensity="0.85"></model-viewer>
</div>

<video class="spread" src="/portraits/AA/AstravatarV2.mov" controls playsinline preload="metadata" aria-label="The Astravatar v2"></video>


<h2>AI Disclaimer</h2>
<p>AI was used to help code the shaders for Unity materials; and used to troubleshoot errors with code for data streaming.</p>