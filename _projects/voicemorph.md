---
layout: research-project
permalink: /projects/voicemorph/
title: VoiceMorph
description: Blending cloned voices in small steps to study when a voice stops sounding like your own.
importance: 2
featured: true
category: research
img: /assets/portfolio/covers/voicemorph.webp
image_alt: A continuum from an original voice to a target voice at five morph levels.
period: "May–September 2025"
institution: MIT Media Lab · Fluid Interfaces
people: "Advisor: Pattie Maes"
contribution: "Implemented the voice-morphing pipeline and TouchDesigner experimental interface and analyzed recognition ratings and response times."
paper_url: https://arxiv.org/abs/2510.16192
---

<div class="project-context">MIT Media Lab · Fluid Interfaces · With Kye Shimizu, Ananya Ganesh, and Pattie Maes<br>arXiv preprint</div>

How much can a synthetic voice change before its speaker stops hearing it as their own? We made that question measurable by creating a continuum between a clone of each participant's voice and a demographically matched target voice, then asking the participant to judge samples from across the continuum.

[Read the preprint](https://arxiv.org/abs/2510.16192)

{% include portfolio-figure.liquid src="/assets/portfolio/voicemorph-continuum.webp" alt="An illustrated progression from the original voice at zero percent to the target voice at one hundred percent." caption="From the paper. The morphing level controls how far the synthesized voice moves toward the target speaker." %}

## Building the voice continuum

We recorded participants in a studio using a Shure SM7B microphone and a Focusrite Scarlett 18i20 interface. We generated voice clones and matched them with target speakers selected from Mozilla Common Voice. Using Cartesia's voice-mixing interface, we interpolated between the two 192-dimensional voice embeddings in one-percentage-point steps. The endpoints were the participant's cloned voice and the target voice. We normalized playback loudness to reduce differences unrelated to the morph.

## What participants did

Twenty-one participants completed the in-person study. After recording their voice and watching a short intervening video, they listened through closed-back headphones. Each participant completed 131 trials in random order, with unmodified recordings and other-speaker clips serving as anchors alongside the synthesized morphs. After each clip, they rated how much it sounded like them from 1 to 7. We recorded response time from the appearance of the rating screen, then interviewed participants about how they made those judgments.

{% include portfolio-figure.liquid src="/assets/portfolio/voicemorph-study.webp" alt="The study progressed from consent and voice recording through an intervening video, a listening task, and an exit interview." caption="From the paper. The study procedure combined a controlled listening task with an exit interview." %}
{% include portfolio-figure.liquid src="/assets/portfolio/voicemorph-trial.webp" alt="A trial shows a fixation cross, plays an audio clip, prompts a one-to-seven similarity rating, and confirms the response." caption="From the paper. The participant-facing sequence for a single listening trial." %}

## What I built

I implemented the voice cloning and morphing pipeline and built the experiment interface in TouchDesigner. The network linked audio recording and playback, trial generation, the participant display, and response timing. I helped run sessions, process the ratings and response-time data, check synthesis quality with UTMOSv2, and draft the manuscript.

{% include portfolio-figure.liquid src="/assets/portfolio/voicemorph-touchdesigner.webp" alt="The TouchDesigner network used in the study. The visible node groups include audio recording, trial generation, interface display, and response timing." caption="My TouchDesigner experiment network. The callouts mark audio recording (1), trial generation (2), and response timing (3). Identifying values are masked." %}

## What we found

<div class="portfolio-key-result"><strong>35.2% morphing</strong> was where the fitted group curve crossed 4, the midpoint of the seven-point self-similarity scale. The 95% confidence interval was 31.4% to 38.1%.</div>


Recognition declined gradually and varied across individuals. Larger distances between voice embeddings were associated with slower judgments in the analysis, but did not reliably predict where individuals stopped identifying with a voice. In interviews, participants pointed to intonation, pacing, and how they emphasized particular words. Some described a clip as close in sound while still feeling unlike how they would say the sentence.

{% include portfolio-figure.liquid src="/assets/portfolio/voicemorph-results.webp" alt="Voice ratings decrease as morphing increases. The upper-left panel shows the group curve crossing the midpoint near 35 percent. Other panels compare ratings and response times." caption="From the paper. Self-similarity ratings and response times across morph levels and comparison voices." %}

For personalized synthetic speech, these findings suggest evaluating whether a voice preserves recognizable ways of speaking alongside acoustic similarity. The estimate comes from an exploratory study with 21 participants and a read-aloud task. Other speakers, synthesis systems, and conversational settings may yield different boundaries.
