---
layout: research-project
demo_id: robot
title: Dance Robot
description: A musical robot that responds to touch and hand gestures with song-specific choreography.
importance: 1
category: project
period: Fall 2024
institution: Cornell University · INFO 4320
img: /assets/portfolio/covers/dance-robot.webp
image_alt: Final dance robot with a lit face display, pink articulated arms, and a visible wiring harness.
demo_url: https://www.youtube.com/watch?v=hZGC8_OUNQo&t=36s
repo_url: https://github.com/minghan-gao/24FA-musical-robot
---

<div class="project-context">Cornell University · INFO 4320 · Team project with Warren Hua and Xiaoxin Li</div>

Our team built an expressive robot that combines music, movement, and hand gestures. A touch input starts the robot, and gestures change which song and dance it performs. The choreography moves its head, arms, and antennae.

<iframe src="https://www.youtube-nocookie.com/embed/hZGC8_OUNQo?start=36" title="Dance Robot final demonstration" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

[Watch on YouTube](https://www.youtube.com/watch?v=hZGC8_OUNQo&t=36s) · [View the firmware on GitHub](https://github.com/minghan-gao/24FA-musical-robot)

## Final presentation and build

<div class="portfolio-media-grid portfolio-robot-photos">
  {% include portfolio-figure.liquid src="/assets/portfolio/dance-final-presentation.webp" alt="Visitors gather around the Dance Robot table at the Sciencenter presentation." caption="Final presentation at the Sciencenter." %}
  {% include portfolio-figure.liquid src="/assets/portfolio/dance-final-interior.webp" alt="Front view of the finished robot showing its display, articulated arms, and wiring inside the wooden body." caption="Inside the final robot. The open body exposes wiring to the display and actuators." %}
</div>

We built the body around a wooden enclosure, used a stepper motor to turn the head, and mounted servo-driven joints in the shoulders, elbows, and antennae. Reusable gestures such as waves, salutes, and stretches became the building blocks for the choreography.

## How the final interaction works

The ESP32 firmware reads a touch sensor and a directional gesture sensor. Left and right browse the track list, while up and down choose a different track at random. A DFPlayer module handles audio playback. The firmware maps each song to one of six programmed routines, built from reusable motion functions for the robot's joints.

## Try the gesture controls

Use the buttons to see how the firmware selects a track and its choreography. This browser simulation shows the selection and playback state, alongside a stylized motion sketch.

<div class="portfolio-explorer" id="dance-robot-console" data-robot-console>
  <div class="portfolio-robot-stage" data-robot-stage aria-hidden="true">
    <div class="portfolio-robot-drawing">
      <div class="portfolio-robot-head"><span class="portfolio-robot-face">•‿•</span></div>
      <div class="portfolio-robot-neck"></div>
      <div class="portfolio-robot-body">
        <span class="portfolio-robot-arm portfolio-robot-arm-left"></span>
        <span class="portfolio-robot-arm portfolio-robot-arm-right"></span>
      </div>
    </div>
  </div>
  <output class="portfolio-robot-status" data-robot-status role="status" aria-live="polite">Track 1 · All I Want. Waiting for touch or a gesture.</output>
  <div class="portfolio-explorer-controls" data-robot-controls hidden role="group" aria-label="Simulate robot inputs">
    <button type="button" data-gesture="touch">Touch</button>
    <button type="button" data-gesture="previous">← Previous</button>
    <button type="button" data-gesture="next">Next →</button>
    <button type="button" data-gesture="shuffle">↑ / ↓ Shuffle</button>
  </div>
  <ul class="portfolio-robot-tracks" aria-label="Track-to-routine mapping from the firmware">
    <li class="robot-track-selected" data-track="1"><strong>1</strong> · <span data-routine>All I Want</span></li>
    <li data-track="3"><strong>3</strong> · <span data-routine>Try Everything</span></li>
    <li data-track="5"><strong>5</strong> · <span data-routine>Feel the Love</span></li>
    <li data-track="7"><strong>7</strong> · <span data-routine>City of Stars</span></li>
    <li data-track="9"><strong>9</strong> · <span data-routine>Puff the Magic Dragon</span></li>
    <li data-track="11"><strong>11</strong> · <span data-routine>Do You Want to Build a Snowman?</span></li>
  </ul>
  <p class="portfolio-meta">Left and right wrap around the track list. Up and down pick from the other pairs of tracks, as in the firmware. The video shows the physical motion and sound.</p>
</div>

## How the choreography was built

We used the ESP32 to connect three parts of the experience: gesture input, music playback through the DFPlayer, and motor control. The six song routines were programmed as sequences of poses and timed movements. Servos move the shoulders, elbows, and antennae, and a stepper rotates the head. The same joints can express different rhythms through changes in timing and range. For example, the “Snowman” routine opens with a knocking gesture, while “City of Stars” starts with slower movements and alternates between the arms.

<details>
  <summary>See the earlier mechanical prototype</summary>
  {% include portfolio-figure.liquid src="/assets/portfolio/dance-prototype.webp" alt="Early wooden robot prototype with exposed linkages and electronics." caption="An earlier prototype used to test the mechanical layout before the final build." %}
</details>
