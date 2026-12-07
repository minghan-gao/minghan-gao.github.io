---
layout: research-project
permalink: /projects/emotional-voice-asl/
title: Emotional Voice in ASL Translation
description: Testing how expressive synthesized speech helps hearing non-signers recognize emotion in signed communication.
importance: 1
featured: true
category: research
img: /assets/portfolio/covers/asl.webp
image_alt: Illustrated comparison of neutral and emotional translations of a signed conversation.
period: "February–September 2024"
institution: Cornell University · SciFi Lab
people: "Advisor: Cheng Zhang"
contribution: "Developed the emotional text-to-speech pipeline, helped write the stimulus scripts, and prepared the signed video and audio for controlled studies."
paper_url: https://dl.acm.org/doi/10.1145/3757597
---

<div class="project-context">Cornell University · SciFi Lab · With Cheng Zhang and Hyunchul Lim<br>Published at CSCW 2025</div>

A signer can furrow their brows to intensify what they are saying, and a hearing listener unfamiliar with ASL may read that expression as anger. We investigated whether a sign-to-speech system can use vocal tone to help listeners recognize the signer's emotional intent when the face also carries linguistic information.

[Published paper](https://dl.acm.org/doi/10.1145/3757597) · [Open preprint](https://arxiv.org/abs/2412.05738)

## Hear the difference

Play the clips one at a time to compare the neutral and emotional voice versions. The signer is shown in both versions. The emotional version uses a synthesized tone chosen to match the signer's expression. The study also included a subtitles-only condition.

<div class="portfolio-media-grid">
  <figure>
    <h3>Neutral voice</h3>
    <video controls playsinline preload="none" poster="{{ '/assets/portfolio/asl-neutral-still.webp' | relative_url }}" aria-label="ASL example with neutral synthesized speech">
      <source src="{{ '/assets/portfolio/asl-neutral.mp4' | relative_url }}" type="video/mp4">
      <a href="{{ '/assets/portfolio/asl-neutral.mp4' | relative_url }}">Download the neutral-voice clip</a>
    </video>
  </figure>
  <figure>
    <h3>Emotional voice</h3>
    <video controls playsinline preload="none" poster="{{ '/assets/portfolio/asl-emo-still.webp' | relative_url }}" aria-label="ASL example with emotional synthesized speech">
      <source src="{{ '/assets/portfolio/asl-emo.mp4' | relative_url }}" type="video/mp4">
      <a href="{{ '/assets/portfolio/asl-emo.mp4' | relative_url }}">Download the emotional-voice clip</a>
    </video>
  </figure>
</div>

## Duality of Facial Expressions from ASL

{% include portfolio-figure.liquid src="/assets/portfolio/asl-translation.webp" alt="An illustration compares a signed conversation translated with neutral and emotional speech." caption="From the paper. The same signed exchange can be interpreted differently depending on the tone of the translation." %}

Facial expressions in ASL can convey emotion and modify the meaning of a sign. For example, the **MM** marker can indicate how an action was performed, while **INTENSE** can signal that something was much greater than expected. In a single sentence, these markers can appear alongside an emotional expression. We wanted to see whether hearing non-signers recognized the emotion in that setting and whether a voice cue helped.

{% include portfolio-figure.liquid src="/assets/portfolio/asl-facial-expressions.webp" alt="A signer demonstrates emotional expressions in the upper row and linguistic facial markers in the lower row." caption="From the paper. Examples of emotional expressions and linguistic facial markers in ASL." %}

## How we designed the study

We scripted 98 signed sentences by varying the emotional expression, the linguistic marker, and which came first. We used Azure Neural Text to Speech for the supported voice styles and a separate synthesis model for disgust and surprise. Before the main study, 19 hearing non-signers rated the generated voices to help us choose the stimuli. The main experiment randomly assigned 45 hearing non-signers to subtitles only, neutral synthesized speech, or synthesized speech with a tone aligned to the intended emotion. We analyzed 43 responses after excluding two. The survey measured emotion recognition, comprehension of signed meaning, and perceived effort.

{% include portfolio-figure.liquid src="/assets/portfolio/asl-stimuli.webp" alt="Example clips covering facial expressions on their own and combinations of expressions during signing." caption="From the paper. Example stimuli used to vary the kinds of facial information available to viewers." %}

## What we found

<div class="portfolio-key-result"><strong>48.6% emotion recognition with emotional speech, 36.7% with neutral speech, and 33.1% with subtitles</strong> when the clips combined emotional and linguistic facial expressions during signing.</div>


Emotional speech performed significantly better than both comparison conditions in these clips. Benefits depended on the emotion and on how clearly the voice communicated it. For example, recognition of surprise rose from 24% with subtitles to 63% with emotional speech in this comparison. Happiness remained hard to identify, even with the expressive voice. The paper also reports that clearer emotional cues did not yield a significant improvement in understanding the signs' meaning in this comparison.

{% include portfolio-figure.liquid src="/assets/portfolio/asl-study-results.webp" alt="Four study panels comparing emotion recognition, comprehension, and perceived effort under subtitles, neutral voice, and emotional voice." caption="From the paper. Results for clips that combined emotional and linguistic facial expressions during signing." %}

In the follow-up survey, 48 Deaf and hard-of-hearing respondents and 43 hearing non-signers weighed in on expressive voice design. Deaf and hard-of-hearing respondents described situations where a small set of basic emotions felt too limited. Happiness ranked highly for them even though it was difficult to convey with the study voices. This points to two separate design tasks: making a tone recognizable and giving signers enough range to express what they mean.

## My contribution

I developed the emotional TTS pipeline, helped write the scripts, and aligned the synthesized speech with the signed videos. I helped implement the randomized Qualtrics studies and prepared the stimuli for consistent presentation. I also contributed to condition comparisons and visualizations of which emotions participants confused.
