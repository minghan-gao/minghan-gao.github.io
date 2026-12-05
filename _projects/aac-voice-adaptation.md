---
layout: research-project
demo_id: aac
title: Feeling Heard · Expressive Voice in AAC
description: Designing an AAC interface and a study of how AI-suggested tone affects conversations between familiar partners.
importance: 4
category: research
img: /assets/portfolio/covers/aac.webp
image_alt: AAC interface with text composition, inline tone tags, and suggestions.
period: "September 2026–present"
institution: Cornell Tech
people: "Advisor: Thijs Roumen"
contribution: "Built the tone-selection interface and local suggestion pipeline and helped design the paired conversation study."
---

<div class="project-context">Cornell Tech · Matter of Tech Lab · With Thijs Roumen and Tobias Weinberg<br>Working prototype · Study planned</div>

A synthesized voice can say the right words while missing the tone someone intended. Adding tone controls gives people who use augmentative and alternative communication (AAC) more options, but every extra selection can slow a live conversation. We want to understand when AAC users choose to change their tone, how familiar partners interpret the result, and whether AI suggestions help users express themselves while preserving their control.

## What I built

I built a browser-based AAC prototype that keeps the draft, tone controls, and Speak button on one screen. As the user types, a local language model updates six tone suggestions based on the draft. The user can take a suggestion, choose from the full tone list, or continue composing. Clicking a tone or using a numbered shortcut inserts a visible tag at the cursor. Multiple tags can mark different parts of a message. The user chooses when to send the tagged message to the speech service.

{% include portfolio-figure.liquid src="/assets/portfolio/aac-interface.webp" alt="Screenshot of the AAC composer with a large text field, visible inline tone tags, and six tone options." caption="The working interface. The speaker controls which tags enter the draft and when the message is spoken." %}

I treated the AI as an optional control alongside manual selection. A suggestion can save a trip through the full tone list, while the speaker still decides whether it fits the message and where it belongs. That lets us ask about the effort of using the feature and the experience of having the system suggest an emotion in the first place.

## Try a tone in conversation

The words stay the same. Choose a delivery and press **Speak** to see how the partner might respond. This illustrative exchange uses clips generated with ElevenLabs Eleven v4, with the same voice for all three tones.

<div class="portfolio-explorer portfolio-aac-demo" id="aac-tone-demo" data-aac-demo>
  <div class="portfolio-aac-dialogue">
    <div class="portfolio-message">
      <span class="portfolio-message-speaker">Conversation partner</span>
      <p>Should we try something new this weekend?</p>
    </div>
    <div class="portfolio-message portfolio-message-participant">
      <span class="portfolio-message-speaker">Your message</span>
      <p>That sounds good to me.</p>
    </div>
  </div>
  <div data-aac-controls hidden>
    <div class="portfolio-explorer-controls" role="group" aria-label="Choose a delivery tone">
      <button type="button" data-aac-tone="neutral" data-aac-clip="{{ '/assets/portfolio/aac-audio/neutral.mp3' | relative_url }}" aria-pressed="true">Neutral</button>
      <button type="button" data-aac-tone="excited" data-aac-clip="{{ '/assets/portfolio/aac-audio/excited.mp3' | relative_url }}" aria-pressed="false">Excited <small>Example suggestion</small></button>
      <button type="button" data-aac-tone="thoughtful" data-aac-clip="{{ '/assets/portfolio/aac-audio/thoughtful.mp3' | relative_url }}" aria-pressed="false">Thoughtful</button>
    </div>
    <div class="portfolio-aac-action">
      <p>Selected tone <strong data-aac-current>Neutral</strong></p>
      <button type="button" class="portfolio-aac-speak" data-aac-speak>Speak</button>
    </div>
    <div data-aac-response aria-live="polite" class="portfolio-aac-response"></div>
  </div>
  <noscript><p>With tone controls, the speaker can choose a delivery before sending the message.</p></noscript>
</div>

## How the paired study will work

We plan to recruit **six to eight adults who use text-to-speech AAC**, each with a familiar communication partner. Each pair will have two roughly 15-minute conversations, with interface order and suggested topics counterbalanced. Participants will select a base voice and practice with the interface first. They can use their usual access accommodations and choose, change, or skip conversation topics.

- **Standard speech.** The AAC participant types and speaks with the chosen voice and no tone controls.
- **AI-assisted tone controls.** The AAC participant can accept a suggestion, pick a tone manually from the full list, or speak without using a tone. A familiar partner responds as in an ordinary conversation.

{% include portfolio-figure.liquid src="/assets/portfolio/aac-paired-study.webp" alt="Illustration of an AAC user composing a message on a tablet while a familiar partner listens across a table." caption="AI-generated illustration of the planned conversation setup. One person composes and speaks through the AAC prototype while their familiar partner responds." %}

The two-condition design tests what happens when AI suggestions and manual controls are available together. Within the assisted condition, we can examine how people use the two paths and interview them about how each feels.

## What we will look for

| Research question | Planned evidence |
| --- | --- |
| When is changing tone worth the effort? | Which tones participants choose or skip, the interaction cost of those choices, and what participants say made a moment worth adjusting. |
| How does tone affect both sides of the conversation? | Separate ratings from users and partners, plus examples of clarity, interruptions, or moments where a partner interpreted the delivery differently than intended. |
| Do suggestions preserve control? | Whether suggestions are accepted, ignored, or replaced by manual choices, and when participants say the resulting voice felt like their own expression. |

After each block, both people will complete brief ratings. A comparative interview will ask them to revisit moments where tone helped, misled, or interrupted the flow. We will interpret message-to-playback time alongside a person's access method and message length. With a small study, the primary goal is to identify interaction patterns and explain why they matter to both people in the conversation.
