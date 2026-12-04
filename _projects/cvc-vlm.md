---
layout: research-project
demo_id: cvc
title: Egocentric Video Understanding for Surgical Training
description: Evaluating whether vision-language models can recognize procedural activity from head-mounted video of simulated central line placement.
importance: 3
category: research
img: /assets/portfolio/covers/cvc.webp
image_alt: First-person view of gloved hands holding a blue instrument next to a draped mannequin.
period: "September 2026–present"
institution: Carnegie Mellon University
people: "Advisor: Justin Chan"
contribution: "I annotated activity timelines, built comparisons across recordings, and investigated failure cases to decide what to test next."
---

<div class="project-context">Carnegie Mellon University · Ongoing independent research with Justin Chan<br>Mannequin simulations of central venous catheterization (CVC)</div>

**Can a vision-language model recognize what an operator is doing from head-mounted video of a simulated procedure?** I annotated activity timelines, built comparisons across recordings, and investigated failure cases to decide what to test next.

<div class="portfolio-key-result"><strong>Macro F1 improved from 0.463 to 0.548 on 176 annotated targets from a held-out recording, an approximately 18% relative improvement.</strong> This was a preliminary low-learning-rate LoRA result on one held-out recording.</div>

{% include portfolio-figure.liquid src="/assets/portfolio/cvc-opening-slide106.webp" alt="Head-mounted view of gloved hands holding a blue instrument next to a draped mannequin, with nearby equipment visible." caption="Operator-view frame from a mannequin simulation." class="portfolio-cvc-opening" %}

## Manual annotation changed the task

I created a timestamped reference timeline and compared it with Qwen’s predictions on overlapping clips. The model sometimes assigned different steps to the same moment, depending on the clip. I narrowed the task to observable activities before asking the model to assess procedural performance.

<figure>
  <div class="portfolio-cvc-sequence">
    <div><img src="{{ '/assets/portfolio/cvc-sequence-1.webp' | relative_url }}" alt="At 367.51 seconds, both gloved hands are near the mannequin." loading="lazy"><span>367.51 s</span></div>
    <div><img src="{{ '/assets/portfolio/cvc-sequence-2.webp' | relative_url }}" alt="At 368.85 seconds, the operator continues working at the mannequin." loading="lazy"><span>368.85 s</span></div>
    <div><img src="{{ '/assets/portfolio/cvc-sequence-3.webp' | relative_url }}" alt="At 370.18 seconds, the camera begins to turn toward the blue-covered work surface." loading="lazy"><span>370.18 s</span></div>
    <div><img src="{{ '/assets/portfolio/cvc-sequence-4.webp' | relative_url }}" alt="At 371.52 seconds, the work surface and a tray are centered in the view." loading="lazy"><span>371.52 s</span></div>
  </div>
  <figcaption>Example input sequence. Four consecutive sampled frames show how the operator’s view changes in a few seconds.</figcaption>
</figure>

<aside class="portfolio-key-result"><strong>A separate prediction error.</strong> Qwen labeled gown adjustment as catheter insertion and confirmation of catheter position.</aside>

<div class="portfolio-explorer" data-portfolio-explorer>
  <h3>Compare my annotations with Qwen’s predictions</h3>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Choose a timestamp">
    <button type="button" data-show="cvc-time-gown" aria-controls="cvc-time-gown">4:20–4:35</button>
    <button type="button" data-show="cvc-time-kit" aria-controls="cvc-time-kit">4:36–4:51</button>
    <button type="button" data-show="cvc-time-needle" aria-controls="cvc-time-needle">6:30–6:35</button>
  </div>
  <div class="portfolio-explorer-panel" data-explorer-panel id="cvc-time-gown">
    <dl class="portfolio-case-result"><div><dt>Human annotation · 4:20–4:35</dt><dd>Adjusting gown ties and finishing preparation.</dd></div><div><dt>Qwen</dt><dd>Catheter insertion, then confirmation of catheter position.</dd></div></dl>
  </div>
  <div class="portfolio-explorer-panel" data-explorer-panel id="cvc-time-kit">
    <dl class="portfolio-case-result"><div><dt>Human annotation · 4:36–4:51</dt><dd>Handling the kit and picking up an antiseptic applicator.</dd></div><div><dt>Qwen</dt><dd>An insertion attempt into the mannequin’s chest.</dd></div></dl>
  </div>
  <div class="portfolio-explorer-panel" data-explorer-panel id="cvc-time-needle">
    <dl class="portfolio-case-result"><div><dt>Human annotation · 6:30–6:35</dt><dd>Examining or handling a needle during equipment preparation.</dd></div><div><dt>Qwen</dt><dd>One window: confirming placement. The overlapping window: guidewire insertion.</dd></div></dl>
  </div>
  <p class="portfolio-meta">These are three documented disagreements from the annotation review. The frame strip above is a separate example input.</p>
</div>

## Fine-tuning improved recognition across recordings

I first tried smoothing the predicted timeline. It reduced label switches from **51 to 28**, while agreement with my annotations moved from **14.6% to 15.2%**. Persistent errors led me to group activities into broader classes and fine-tune on one operator’s recording before evaluating on another. On **176 annotated targets from that held-out recording**, macro F1 rose from **0.463** for base Qwen to **0.529** with the first LoRA setting and **0.548** with the lower learning rate.

{% include portfolio-figure.liquid src="/assets/portfolio/cvc-lora-slide81.webp" alt="Macro F1 bars for base Qwen at 0.463, first LoRA at 0.529, and lower-learning-rate LoRA at 0.548." caption="Macro F1 on 176 annotated targets from a single held-out recording." class="portfolio-cvc-chart" %}

## A simple baseline changed the context result

On the same **162 targets** with a supplied prior label, I measured **69.1% accuracy** without context and **73.5%** with protocol context. Simply repeating the supplied prior label reached **92.0%**. That label came from my manual annotations, and nearby timestamps often shared an activity. The baseline showed how much information the prior already supplied, so I interpreted the context gain as a human-assisted result.

{% include portfolio-figure.liquid src="/assets/portfolio/cvc-context-slide88.webp" alt="Accuracy is 69.1 percent without context, 73.5 percent with context, and 92.0 percent by copying the supplied prior label." caption="All three bars use the same 162 targets for which a prior label from the manual timeline was supplied." %}

## Visible objects led me to ask which tool was in use

I tested where the model should look. Hand-centered cropping raised accuracy from **32.5% to 39.2%** on the same **166 held-out frames**. In a separate **256-frame pilot**, Qwen3-VL achieved **62.9%** on original images, **60.9%** with boxes, and **60.5%** with boxes and object names. In the example below, the overlay marks nearby objects but changes a correct access/catheter manipulation prediction to sterile preparation.

<div class="portfolio-cvc-pair">
  {% include portfolio-figure.liquid src="/assets/portfolio/cvc-original-slide127.webp" alt="Original frame showing gloved hands working beside the mannequin." caption="Original frame · Access/catheter manipulation (correct)" %}
  {% include portfolio-figure.liquid src="/assets/portfolio/cvc-annotated-slide127.webp" alt="The same frame with colored bounding boxes for the hands, drape, gown, and sterile package." caption="Frame with boxes and names · Sterile preparation" %}
</div>

<details>
  <summary>See the hand-centered cropping confusion matrices</summary>
  {% include portfolio-figure.liquid src="/assets/portfolio/cvc-four-class-comparison.webp" alt="Paired confusion matrices for 166 held-out frames with 32.5 percent accuracy on original images and 39.2 percent after cropping." caption="Original and hand-centered inputs for the separate 166-frame comparison." %}
</details>

## Inside the experiments

A head-mounted view moves with the operator, so the same frame can show the hands, the active tool, and a lot of nearby equipment. I built visual checks to see whether a detector could isolate the action and to inspect what changed when I transformed the model’s input.

<div class="portfolio-explorer" id="cvc-evidence-lab" data-portfolio-explorer>
  <h3>Explore the visual evidence</h3>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Choose a visual diagnostic">
    <button type="button" data-show="cvc-view-crop" aria-controls="cvc-view-crop">Hand detections and crops</button>
    <button type="button" data-show="cvc-view-weights" aria-controls="cvc-view-weights">Hand weight map</button>
    <button type="button" data-show="cvc-view-sensitivity" aria-controls="cvc-view-sensitivity">Prediction sensitivity</button>
    <button type="button" data-show="cvc-view-vocabulary" aria-controls="cvc-view-vocabulary">Detailed object labels</button>
  </div>
  <div class="portfolio-explorer-panel" data-explorer-panel id="cvc-view-crop">
    <h4>From a detected hand to a model input</h4>
    <div class="portfolio-evidence-grid portfolio-evidence-three">
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-detector-example.webp" alt="Green Grounding DINO box around a gloved hand above a tray of supplies." caption="Detector comparison. Grounding DINO proposed one box in this frame, while MediaPipe returned none." %}
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-crop-full.webp" alt="Full first-person view with the bounds of a hand-centered crop." caption="A separate frame with the crop region marked." %}
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-crop-input.webp" alt="The corresponding square input centered around the detected hands." caption="The corresponding cropped model input." %}
    </div>
    <p>I used a hand detector to place a full-width square around the detected hands. The crop can reduce competing details, but it can also cut out context such as the ultrasound display. Inspecting the input pair made the trade-off visible alongside the 166-frame evaluation above.</p>
  </div>
  <div class="portfolio-explorer-panel" data-explorer-panel id="cvc-view-weights">
    <h4>Emphasize the hands while preserving the scene</h4>
    <div class="portfolio-evidence-grid">
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-dino-pair.webp" alt="Paired simulation frame with Grounding DINO hand boxes on the left and the source frame on the right." caption="Hand detections alongside the source image." %}
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-dino-weights.webp" alt="Grayscale weight map with bright regions at the detected hands and a gradual falloff." caption="Detector-derived weight map. Brighter areas lie closer to the proposed hand regions." %}
    </div>
    <p>I also generated soft weights from Grounding DINO’s hand boxes. In a 48-frame pilot, the detector returned two boxes on 24 frames. That count describes detector output. Measuring how often both hands were located correctly requires human box labels.</p>
  </div>
  <div class="portfolio-explorer-panel" data-explorer-panel id="cvc-view-sensitivity">
    <h4>Probe what influenced a wrong prediction</h4>
    <div class="portfolio-evidence-grid portfolio-evidence-three">
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-diagnostic-original.webp" alt="Original video frame with gloved hands and an ultrasound display." caption="Source frame. Human label: ultrasound." %}
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-diagnostic-gradient.webp" alt="Input-gradient marks on the same frame for the model’s sterile-preparation prediction." caption="Gradient map for the predicted class." %}
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-diagnostic-occlusion.webp" alt="Occlusion sensitivity overlay with prominent red near the monitor and ultrasound cart." caption="Occlusion map. Red marks support for the predicted class relative to the reference class in this probe." %}
    </div>
    <p>For this ultrasound frame, the model predicted sterile preparation. I used input gradients and occlusion to inspect sensitivity to image regions. These maps describe sensitivity under each diagnostic. The hand weight map in the other view comes from the detector boxes.</p>
  </div>
  <div class="portfolio-explorer-panel" data-explorer-panel id="cvc-view-vocabulary">
    <h4>Replace broad object names with task-relevant labels</h4>
    <div class="portfolio-evidence-grid portfolio-evidence-three">
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-specific-labels-1.webp" alt="Experimental object labels over a simulated procedure work surface and supplies." caption="Work surface and supplies." %}
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-specific-labels-2.webp" alt="Experimentally labeled mannequin target region and nearby ultrasound equipment." caption="Mannequin target and ultrasound equipment." %}
      {% include portfolio-figure.liquid src="/assets/portfolio/cvc-specific-labels-3.webp" alt="Experimental labels around gloved hands and tools on the drape." caption="Hands, instruments, and packaging." %}
    </div>
    <p>I tried a more specific vocabulary so the annotations could distinguish ultrasound equipment, the mannequin target, hands, and preparation materials. The examples show the vocabulary trial. The next part is linking a hand to the object it is holding or manipulating over time.</p>
  </div>
</div>

## Explore cases from the error review

I reviewed frames where the model’s predictions disagreed across inputs or with my timeline. Pick a case to compare the original image with the named overlay. The prediction grid also shows the boxes-only condition.

<div class="portfolio-explorer" id="cvc-error-explorer" data-portfolio-explorer>
  <h3>Three cases from the review</h3>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Choose a CVC error case">
    <button type="button" data-show="cvc-review-0031" aria-controls="cvc-review-0031">3:58 · Kit preparation</button>
    <button type="button" data-show="cvc-review-0046" aria-controls="cvc-review-0046">5:52 · Drape preparation</button>
    <button type="button" data-show="cvc-review-0120" aria-controls="cvc-review-0120">10:25 · Ultrasound</button>
  </div>
  <div class="portfolio-explorer-panel" id="cvc-review-0031" data-explorer-panel>
    <h4>Kit preparation · 3:58</h4>
    <div class="portfolio-evidence-grid">{% include portfolio-figure.liquid src="/assets/portfolio/cvc-drive-case-raw.webp" alt="The operator opens preparation-kit packaging." caption="Original frame" %}{% include portfolio-figure.liquid src="/assets/portfolio/cvc-drive-case-box.webp" alt="The same kit preparation frame with named boxes over visible objects." caption="Frame with boxes and names" %}</div>
    <dl class="portfolio-case-result portfolio-review-predictions"><div><dt>Human timeline</dt><dd>Sterile preparation</dd></div><div><dt>Original frame <span class="portfolio-case-miss">Differs</span></dt><dd>Equipment preparation</dd></div><div><dt>Boxes only <span class="portfolio-case-match">Matches</span></dt><dd>Sterile preparation</dd></div><div><dt>Boxes + names <span class="portfolio-case-miss">Differs</span></dt><dd>Equipment preparation</dd></div></dl>
    <p>The boxes alone corrected the original prediction. Adding object names brought the earlier error back.</p>
  </div>
  <div class="portfolio-explorer-panel" id="cvc-review-0046" data-explorer-panel>
    <h4>Drape preparation · 5:52</h4>
    <div class="portfolio-evidence-grid">{% include portfolio-figure.liquid src="/assets/portfolio/cvc-review-0046-raw.webp" alt="The operator handles the drape near the mannequin." caption="Original frame" %}{% include portfolio-figure.liquid src="/assets/portfolio/cvc-review-0046-box.webp" alt="The same drape preparation frame with named boxes over visible objects." caption="Frame with boxes and names" %}</div>
    <dl class="portfolio-case-result portfolio-review-predictions"><div><dt>Human timeline</dt><dd>Sterile preparation</dd></div><div><dt>Original frame <span class="portfolio-case-match">Matches</span></dt><dd>Sterile preparation</dd></div><div><dt>Boxes only <span class="portfolio-case-match">Matches</span></dt><dd>Sterile preparation</dd></div><div><dt>Boxes + names <span class="portfolio-case-miss">Differs</span></dt><dd>Ultrasound</dd></div></dl>
    <p>Only the named overlay changed the prediction. The ultrasound display was visible, although the reference activity was sterile preparation.</p>
  </div>
  <div class="portfolio-explorer-panel" id="cvc-review-0120" data-explorer-panel>
    <h4>Ultrasound · 10:25</h4>
    <div class="portfolio-evidence-grid">{% include portfolio-figure.liquid src="/assets/portfolio/cvc-review-0120-raw.webp" alt="The operator scans at the mannequin while the ultrasound display remains in view." caption="Original frame" %}{% include portfolio-figure.liquid src="/assets/portfolio/cvc-review-0120-box.webp" alt="The same ultrasound frame with named boxes over visible objects." caption="Frame with boxes and names" %}</div>
    <dl class="portfolio-case-result portfolio-review-predictions"><div><dt>Human timeline</dt><dd>Ultrasound</dd></div><div><dt>Original frame <span class="portfolio-case-match">Matches</span></dt><dd>Ultrasound</dd></div><div><dt>Boxes only <span class="portfolio-case-miss">Differs</span></dt><dd>Equipment preparation</dd></div><div><dt>Boxes + names <span class="portfolio-case-miss">Differs</span></dt><dd>Sterile preparation</dd></div></dl>
    <p>Both overlays changed a correct ultrasound prediction, but they led to different errors.</p>
  </div>
</div>

My next question is how to represent what a hand is doing with a tool over time so the system can connect its predictions to visible evidence.
