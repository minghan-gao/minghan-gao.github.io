---
layout: research-project
demo_id: echo
title: Wrist-Worn Whisper Recognition
description: A smartwatch-style prototype that uses ultrasonic echoes to classify 29 whispered commands.
importance: 2
category: project
period: Spring 2025
institution: Cornell University · INFO 4120
img: /assets/portfolio/covers/whisper.webp
image_alt: Exposed circuit board, ribbon cables, and acoustic components mounted on a wristband.
report: /assets/portfolio/whisper-report.pdf
slides: /assets/portfolio/whisper-slides.pdf
---

<div class="project-context">Cornell University · INFO 4120 · Team project</div>

A wrist-worn interface could let someone whisper a command in a quiet space without speaking at their usual volume. We explored whether a wearable could identify those commands from the way ultrasonic echoes change as the user articulates.

[Read the report]({{ page.report | relative_url }}) · [View the slides]({{ page.slides | relative_url }})

{% include portfolio-figure.liquid src="/assets/portfolio/whisper-hardware.webp" alt="An overhead view of the wristband with the circuit board, ribbon cables, and acoustic components exposed." caption="Wrist-worn prototype with the acoustic components and connections visible." %}

## Building the sensing pipeline

We built a wrist enclosure around a Teensy 4.1, two ultrasonic speakers, and two microphones. Each speaker transmitted a frequency-modulated continuous-wave chirp in a separate band. Both microphones recorded the returning signals, giving us four speaker–microphone paths. The Teensy logged the recordings to a microSD card. We converted them into differential echo profiles that capture changes in the reflected signal as the lips and mouth move.

{% include portfolio-figure.liquid src="/assets/portfolio/whisper-iterations.webp" alt="Three panels showing the watch form factor and two enclosure designs." caption="From the project slides. The enclosure evolved as we worked out how to mount the sensors and route cables." %}

## Collecting and classifying commands

Four participants each completed 11 sessions, whispering 29 commands five times per session. That yielded **6,380 labeled utterances**. The commands covered digits, media controls, wake words, and short phrases. Participants sat in a quiet room and held the wristband about 10–13 cm from their mouth while following prompts on a screen.

<div class="portfolio-explorer portfolio-whisper-demo" id="whisper-collection" data-portfolio-explorer>
  <h3>How we recorded a whisper</h3>
  <div class="portfolio-whisper-stage">
    <svg class="portfolio-whisper-illustration" viewBox="0 0 560 278" role="img" aria-label="Animated schematic of a seated participant bringing their wrist-mounted sensor near their lips to whisper a prompted command.">
      <rect width="560" height="278" fill="#e8efe7"/>
      <circle cx="414" cy="126" r="103" fill="#f8f5e8"/>
      <path d="M118 275v-96q0-18 18-18h35v114" fill="#c3d3c4" stroke="#647b6b" stroke-width="3"/>
      <path d="M351 259h192m-11 0v19m-160-19v19" fill="none" stroke="#8e806c" stroke-width="5" stroke-linecap="round"/>
      <rect x="414" y="83" width="110" height="68" rx="8" fill="#fdfbf4" stroke="#627a6d" stroke-width="3"/>
      <path d="M469 151v20m-22 0h44" fill="none" stroke="#627a6d" stroke-width="3" stroke-linecap="round"/>
      <text x="469" y="124" fill="#304d43" font-size="20" font-family="system-ui, sans-serif" font-weight="700" text-anchor="middle">Open</text>
      <path d="M152 278v-91q3-23 26-33l26-10 26 13q14 11 20 33l20 88z" fill="#608a80" stroke="#355b51" stroke-width="3"/>
      <path d="M193 151l8-51 36 10-4 47q-17 15-40-6z" fill="#bb805f" stroke="#664939" stroke-width="3"/>
      <path d="M174 111q-21-31-1-58 18-25 47-22 27 0 35 25l3 25 11 23-12 5-1 18q-1 17-20 16-29-1-46-18z" fill="#d29c78" stroke="#664939" stroke-width="3"/>
      <path d="M175 111q-15-15-14-45 1-41 42-46 41-6 53 26-19-7-32 6-11 13-37 18l2 34z" fill="#3c342e" stroke="#3c342e" stroke-width="3"/>
      <path d="M195 101q-7-7-11-2-5 8 5 15m45-31q8-5 12-1m3 34 8 1" fill="none" stroke="#664939" stroke-width="3" stroke-linecap="round"/>
      <path d="M208 191q18-17 34-5l62 14q11 4 8 15-2 13-15 12l-77-6q-18-2-21-14-2-8 9-16z" fill="#80a398" stroke="#355b51" stroke-width="3"/>
      <g class="portfolio-whisper-forearm">
        <path d="M300 201q35-5 81-1l24-3 23-5q9-2 11 6 2 6-4 9l-15 5 7 2q6 3 2 8-3 4-11 5l-29-3q-64 7-87 2-13-3-13-14 1-9 11-11z" fill="#d29c78" stroke="#664939" stroke-width="3"/>
        <rect x="379" y="193" width="12" height="33" rx="4" fill="#303c37"/>
        <rect x="366" y="188" width="29" height="15" rx="4" fill="#446e62" stroke="#213e37" stroke-width="2.5"/>
        <circle cx="374" cy="196" r="2" fill="#e7f4d0"/><circle cx="387" cy="196" r="2" fill="#e7f4d0"/>
      </g>
      <g class="portfolio-whisper-waves" fill="none" stroke="#94583f" stroke-width="2.5" stroke-linecap="round">
        <path d="M271 113q7 4 3 11m5-16q11 7 5 19m4-24q14 10 7 27"/>
      </g>
    </svg>
  </div>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Whisper study setup steps">
    <button type="button" data-show="whisper-start" aria-controls="whisper-start">Read the prompt</button>
    <button type="button" data-show="whisper-raise" aria-controls="whisper-raise">Raise the wrist</button>
    <button type="button" data-show="whisper-speak" aria-controls="whisper-speak">Whisper</button>
    <button type="button" data-play-sequence>Play sequence</button>
  </div>
  <div class="portfolio-whisper-steps" aria-live="polite">
    <p class="portfolio-explorer-panel" id="whisper-start" data-explorer-panel><strong>Read the prompt.</strong> A seated participant sees a command on the screen.</p>
    <p class="portfolio-explorer-panel" id="whisper-raise" data-explorer-panel><strong>Raise the wrist.</strong> The participant holds the device about 10–13 cm from their mouth.</p>
    <p class="portfolio-explorer-panel" id="whisper-speak" data-explorer-panel><strong>Whisper.</strong> The participant whispers the command. The device logs ultrasonic reflections as the lips and mouth move.</p>
  </div>
</div>

We adapted an ImageNet-pretrained ResNet-18 and compared two ways of organizing the same echoes. The first stacked all four paths vertically into one input channel. The second kept one channel per acoustic path. We used class-stratified splits and training-time augmentation.

{% include portfolio-figure.liquid src="/assets/portfolio/whisper-echoes.webp" alt="Echo profiles for Open, Close, Previous, and Next across four participants." caption="Differential echo profiles show variation across utterances and across participants saying the same command." %}

## Explore the echo profiles

Choose a command to compare how it looked across the four participants. Each image is a crop from the report’s echo-profile figure. The horizontal axis shows time bins. Each plot keeps its original intensity scale.

<div class="portfolio-explorer" id="echo-explorer" data-portfolio-explorer>
  <h3>One command, four wearers</h3>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Choose a whispered command">
    <button type="button" data-show="echo-open" aria-controls="echo-open">Open</button>
    <button type="button" data-show="echo-close" aria-controls="echo-close">Close</button>
    <button type="button" data-show="echo-previous" aria-controls="echo-previous">Previous</button>
    <button type="button" data-show="echo-next" aria-controls="echo-next">Next</button>
  </div>
  <div class="portfolio-explorer-panel" id="echo-open" data-explorer-panel>
    <h4>Open</h4>
    <div class="portfolio-echo-grid">
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-open-1.webp" alt="Echo profile for the command Open, participant 1." caption="Participant 1" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-open-2.webp" alt="Echo profile for the command Open, participant 2." caption="Participant 2" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-open-3.webp" alt="Echo profile for the command Open, participant 3." caption="Participant 3" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-open-4.webp" alt="Echo profile for the command Open, participant 4." caption="Participant 4" %}
    </div>
  </div>
  <div class="portfolio-explorer-panel" id="echo-close" data-explorer-panel>
    <h4>Close</h4>
    <div class="portfolio-echo-grid">
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-close-1.webp" alt="Echo profile for the command Close, participant 1." caption="Participant 1" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-close-2.webp" alt="Echo profile for the command Close, participant 2." caption="Participant 2" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-close-3.webp" alt="Echo profile for the command Close, participant 3." caption="Participant 3" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-close-4.webp" alt="Echo profile for the command Close, participant 4." caption="Participant 4" %}
    </div>
  </div>
  <div class="portfolio-explorer-panel" id="echo-previous" data-explorer-panel>
    <h4>Previous</h4>
    <div class="portfolio-echo-grid">
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-previous-1.webp" alt="Echo profile for the command Previous, participant 1." caption="Participant 1" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-previous-2.webp" alt="Echo profile for the command Previous, participant 2." caption="Participant 2" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-previous-3.webp" alt="Echo profile for the command Previous, participant 3." caption="Participant 3" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-previous-4.webp" alt="Echo profile for the command Previous, participant 4." caption="Participant 4" %}
    </div>
  </div>
  <div class="portfolio-explorer-panel" id="echo-next" data-explorer-panel>
    <h4>Next</h4>
    <div class="portfolio-echo-grid">
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-next-1.webp" alt="Echo profile for the command Next, participant 1." caption="Participant 1" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-next-2.webp" alt="Echo profile for the command Next, participant 2." caption="Participant 2" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-next-3.webp" alt="Echo profile for the command Next, participant 3." caption="Participant 3" %}
      {% include portfolio-figure.liquid src="/assets/portfolio/echo-next-4.webp" alt="Echo profile for the command Next, participant 4." caption="Participant 4" %}
    </div>
  </div>
</div>

## Results and limitations

Keeping the paths separate increased macro F1 from **0.42 to 0.56** and validation accuracy from **approximately 43% to 55%**. The model still confused some commands, and the four-person dataset and controlled wrist position limit what we can conclude about new users and everyday movement. The prototype recorded echo profiles for offline classification. The next question is how well recognition holds up as wearers move their wrists or reposition the band.

{% include portfolio-figure.liquid src="/assets/portfolio/whisper-confusion-matrix.webp" alt="The report’s confusion matrix for the four-channel model across the 29 whisper commands." caption="Four-channel confusion matrix from the project report. The diagonal indicates correct classifications." %}
