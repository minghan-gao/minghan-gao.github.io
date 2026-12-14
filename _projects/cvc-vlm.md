---
layout: research-project
demo_id: cvc
title: Egocentric Video Understanding for Surgical Training
description: How do tools, camera viewpoint, and temporal context affect what a vision-language model can recognize in simulated central line placement?
importance: 3
category: research
img: /assets/portfolio/covers/cvc.webp
image_alt: First-person view of gloved hands holding a blue instrument next to a draped mannequin.
period: "September 2026–present"
institution: Carnegie Mellon University
people: "Advisor: Justin Chan"
contribution: "I annotated procedural timelines, organized activities into ten categories, compared three LoRA training strategies, and checked predictions against expert annotations across two fixed camera views."
---

<div class="project-context">Carnegie Mellon University · Ongoing independent research with Justin Chan<br>Mannequin simulations of central venous catheterization (CVC)</div>

<style>
.cvc-row {display:grid;grid-template-columns: minmax(6.7em, 24%) 1fr 4.7em;gap:.5em;align-items:center;font-size:.94rem;margin:.55rem 0;font-variant-numeric:tabular-nums}
.cvc-row strong {text-align:right}
.cvc-track {background:rgba(128,145,155,.18);height:.8rem}
.cvc-track span {display:block;height:100%}
.cvc-key {display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));padding:0;list-style:none;gap:.4rem;font-size:.89rem}
.cvc-key li {display:flex;gap:.55rem;align-items:baseline}
.cvc-key span {flex:none;width:.85rem;height:.85rem}
.cvc-note {margin:1.3rem 0;padding:.5rem 0;border-block:1px solid var(--global-divider-color,#ccc)}
.cvc-note summary {font-weight:600;cursor:pointer;padding:.55rem 0}
.research-project-body [id^="cvc-time-"] img {width:100%;height:auto}
</style>

**How can a model tell which tool someone is using when several are in view?** In a head-mounted recording, a turn of the head can move the action out of frame. I study what a vision-language model can infer from the evidence that remains.

<figure>
  <div class="portfolio-cvc-sequence">
    <div><img src="{{ '/assets/portfolio/cvc-sequence-1.webp' | relative_url }}" alt="At 367.51 seconds, both gloved hands are near the mannequin." loading="lazy"><span>367.51 s</span></div>
    <div><img src="{{ '/assets/portfolio/cvc-sequence-2.webp' | relative_url }}" alt="At 368.85 seconds, the operator continues working at the mannequin." loading="lazy"><span>368.85 s</span></div>
    <div><img src="{{ '/assets/portfolio/cvc-sequence-3.webp' | relative_url }}" alt="At 370.18 seconds, the camera begins to turn toward the blue-covered work surface." loading="lazy"><span>370.18 s</span></div>
    <div><img src="{{ '/assets/portfolio/cvc-sequence-4.webp' | relative_url }}" alt="At 371.52 seconds, the work surface and a tray are centered in the view." loading="lazy"><span>371.52 s</span></div>
  </div>
  <figcaption>Example input sequence. Four consecutive sampled frames show how the operator’s view changes in a few seconds.</figcaption>
</figure>

## When a visible tool suggests the wrong step

I annotated activity timelines and checked Qwen’s predictions against them. In the draping example, the ultrasound display is visible while the operator handles the drape. Adding object names changed a correct prediction to ultrasound. Select a case to see how the same image led to different answers.

<div class="portfolio-explorer" id="cvc-error-explorer" data-portfolio-explorer>
  <h3>Three cases from the review</h3>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Choose a CVC error case">
    <button type="button" data-show="cvc-review-0046" aria-controls="cvc-review-0046">5:52 · Drape preparation</button>
    <button type="button" data-show="cvc-review-0031" aria-controls="cvc-review-0031">3:58 · Kit preparation</button>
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

## Does teaching the model about objects help?

The original four categories left some activities hard to describe. I reorganized 236 frames from two recordings into ten steps, separating actions such as preparing an ultrasound probe and scanning with it.

<details class="cvc-note">
<summary>Explore the ten steps and their test counts</summary>
<ul class="cvc-key">
<li>Sterile barriers and field setup (28)</li>
<li>Skin antisepsis (2)</li>
<li>Draping (2)</li>
<li>Instrument and catheter preparation (19)</li>
<li>Ultrasound probe preparation (4)</li>
<li>Vascular access and confirmation (16)</li>
<li>Guidewire handling and confirmation (6)</li>
<li>Incision and dilation (3)</li>
<li>Catheter placement (1)</li>
<li>Standalone ultrasound scanning (9)</li>
</ul>
<p>Counts are unique test frames. Across the three training conditions, the model labeled about 31% of vascular access examples as standalone scanning. With just one catheter placement frame, this split tells us very little about that step.</p>
</details>

I fine-tuned Qwen3-VL-8B with LoRA to predict the **step alone**, then trained separate versions that also reported **object names and boxes** or **objects and hand–object interactions**. I kept the training schedule, split and three random seeds the same across conditions.

<aside class="portfolio-key-result"><strong>Two recordings · 146 training frames · 90 test frames</strong><br>I assigned whole 18-second blocks to training or testing to reduce overlap between nearby frames. Both recordings appear in both sets, so this comparison cannot establish performance on a new operator.</aside>

<div class="portfolio-explorer" data-portfolio-explorer>
  <h3>Step accuracy by evidence group</h3>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Step accuracy by evidence group">
    <button type="button" data-show="cvc-accuracy-0" aria-controls="cvc-accuracy-0">All frames</button>
    <button type="button" data-show="cvc-accuracy-1" aria-controls="cvc-accuracy-1">Clear evidence</button>
    <button type="button" data-show="cvc-accuracy-2" aria-controls="cvc-accuracy-2">Other evidence</button>
  </div>
  <div id="cvc-accuracy-0" data-explorer-panel class="portfolio-explorer-panel">
<p><strong>All frames · 90 test frames</strong> · 0–100%</p>
<div class="cvc-row"><span>Step only</span><span class="cvc-track"><span style="width:74.10%;background:#315D78"></span></span><strong>74.1%</strong></div>
<div class="cvc-row"><span>+ Objects</span><span class="cvc-track"><span style="width:74.10%;background:#16877E"></span></span><strong>74.1%</strong></div>
<div class="cvc-row"><span>+ Interactions</span><span class="cvc-track"><span style="width:73.30%;background:#B86232"></span></span><strong>73.3%</strong></div>
  </div>
  <div id="cvc-accuracy-1" data-explorer-panel class="portfolio-explorer-panel">
<p><strong>Clear evidence · 46 test frames</strong> · 0–100%</p>
<div class="cvc-row"><span>Step only</span><span class="cvc-track"><span style="width:95.70%;background:#315D78"></span></span><strong>95.7%</strong></div>
<div class="cvc-row"><span>+ Objects</span><span class="cvc-track"><span style="width:95.70%;background:#16877E"></span></span><strong>95.7%</strong></div>
<div class="cvc-row"><span>+ Interactions</span><span class="cvc-track"><span style="width:95.70%;background:#B86232"></span></span><strong>95.7%</strong></div>
  </div>
  <div id="cvc-accuracy-2" data-explorer-panel class="portfolio-explorer-panel">
<p><strong>Other evidence · 44 test frames</strong> · 0–100%</p>
<div class="cvc-row"><span>Step only</span><span class="cvc-track"><span style="width:51.50%;background:#315D78"></span></span><strong>51.5%</strong></div>
<div class="cvc-row"><span>+ Objects</span><span class="cvc-track"><span style="width:51.50%;background:#16877E"></span></span><strong>51.5%</strong></div>
<div class="cvc-row"><span>+ Interactions</span><span class="cvc-track"><span style="width:50.00%;background:#B86232"></span></span><strong>50.0%</strong></div>
  </div>
</div>

Each bar averages three runs on the same frames. Adding object or interaction labels showed no consistent advantage. All three models averaged 95.7% on the 46 frames marked clear, compared with 50.0–51.5% on the other 44. The groups contain different activities, so the gap could also reflect which steps were easier to recognize.

## Do smoother predictions agree with experts?

I tested the models on new overhead and right-side videos of six attempts, including one partial attempt. Sampling both views every two seconds gave 2,506 frames at 1,253 paired timestamps. I compared each model’s single-frame predictions before and after applying a rule that delays label changes.

<div class="portfolio-explorer" data-portfolio-explorer>
  <h3>Stability and expert agreement by model</h3>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Stability and expert agreement by model">
    <button type="button" data-show="cvc-smooth-0" aria-controls="cvc-smooth-0">Step + objects</button>
    <button type="button" data-show="cvc-smooth-1" aria-controls="cvc-smooth-1">Step only</button>
    <button type="button" data-show="cvc-smooth-2" aria-controls="cvc-smooth-2">Base Qwen</button>
  </div>
  <div id="cvc-smooth-0" data-explorer-panel class="portfolio-explorer-panel">
<p><strong>Label switches</strong> · 0–700</p>
<div class="cvc-row"><span>Raw</span><span class="cvc-track"><span style="width:94.86%;background:#315D78"></span></span><strong>664</strong></div>
<div class="cvc-row"><span>Smoothed</span><span class="cvc-track"><span style="width:23.00%;background:#16877E"></span></span><strong>161</strong></div>
<p><strong>Expert matches</strong> · 0–112</p>
<div class="cvc-row"><span>Raw</span><span class="cvc-track"><span style="width:22.32%;background:#315D78"></span></span><strong>25/112</strong></div>
<div class="cvc-row"><span>Smoothed</span><span class="cvc-track"><span style="width:23.21%;background:#16877E"></span></span><strong>26/112</strong></div>

  </div>
  <div id="cvc-smooth-1" data-explorer-panel class="portfolio-explorer-panel">
<p><strong>Label switches</strong> · 0–700</p>
<div class="cvc-row"><span>Raw</span><span class="cvc-track"><span style="width:96.86%;background:#315D78"></span></span><strong>678</strong></div>
<div class="cvc-row"><span>Smoothed</span><span class="cvc-track"><span style="width:24.14%;background:#16877E"></span></span><strong>169</strong></div>
<p><strong>Expert matches</strong> · 0–112</p>
<div class="cvc-row"><span>Raw</span><span class="cvc-track"><span style="width:23.21%;background:#315D78"></span></span><strong>26/112</strong></div>
<div class="cvc-row"><span>Smoothed</span><span class="cvc-track"><span style="width:22.32%;background:#16877E"></span></span><strong>25/112</strong></div>

  </div>
  <div id="cvc-smooth-2" data-explorer-panel class="portfolio-explorer-panel">
<p><strong>Label switches</strong> · 0–700</p>
<div class="cvc-row"><span>Raw</span><span class="cvc-track"><span style="width:87.43%;background:#315D78"></span></span><strong>612</strong></div>
<div class="cvc-row"><span>Smoothed</span><span class="cvc-track"><span style="width:23.29%;background:#16877E"></span></span><strong>163</strong></div>
<p><strong>Expert matches</strong> · 0–112</p>
<div class="cvc-row"><span>Raw</span><span class="cvc-track"><span style="width:16.96%;background:#315D78"></span></span><strong>19/112</strong></div>
<div class="cvc-row"><span>Smoothed</span><span class="cvc-track"><span style="width:14.29%;background:#16877E"></span></span><strong>16/112</strong></div>

  </div>
</div>

With object supervision, smoothing reduced label switches from **664 to 161**, while expert agreement moved from **25 to 26 of 112** comparisons. The timeline looked steadier, but most predictions at expert checkpoints still disagreed.

## What if the model sees the preceding eight seconds?

In a separate overhead-only run, I gave the object-supervised model the current frame and up to four earlier frames in order. It matched **25 of 56** expert timestamps. The two-view experiment above used a different denominator, so these counts do not establish a gain from temporal context.

<div class="portfolio-explorer" data-portfolio-explorer>
  <h3>Explore predictions by attempt</h3>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Explore predictions by attempt">
    <button type="button" data-show="cvc-time-0" aria-controls="cvc-time-0">1</button>
    <button type="button" data-show="cvc-time-1" aria-controls="cvc-time-1">2</button>
    <button type="button" data-show="cvc-time-2" aria-controls="cvc-time-2">3</button>
    <button type="button" data-show="cvc-time-3" aria-controls="cvc-time-3">4</button>
    <button type="button" data-show="cvc-time-4" aria-controls="cvc-time-4">5</button>
    <button type="button" data-show="cvc-time-5" aria-controls="cvc-time-5">6 · partial</button>
  </div>
  <div id="cvc-time-0" data-explorer-panel class="portfolio-explorer-panel">
<figure><img src="{{ '/assets/portfolio/cvc-top-1.webp' | relative_url }}" alt="Predicted activities over time for attempt 1" width="890" height="252" loading="lazy">
<figcaption>Attempt 1 · 6/14 expert timestamps matched · 86 label switches</figcaption></figure>
  </div>
  <div id="cvc-time-1" data-explorer-panel class="portfolio-explorer-panel">
<figure><img src="{{ '/assets/portfolio/cvc-top-2.webp' | relative_url }}" alt="Predicted activities over time for attempt 2" width="890" height="252" loading="lazy">
<figcaption>Attempt 2 · 4/9 expert timestamps matched · 35 label switches</figcaption></figure>
  </div>
  <div id="cvc-time-2" data-explorer-panel class="portfolio-explorer-panel">
<figure><img src="{{ '/assets/portfolio/cvc-top-3.webp' | relative_url }}" alt="Predicted activities over time for attempt 3" width="890" height="252" loading="lazy">
<figcaption>Attempt 3 · 4/10 expert timestamps matched · 22 label switches</figcaption></figure>
  </div>
  <div id="cvc-time-3" data-explorer-panel class="portfolio-explorer-panel">
<figure><img src="{{ '/assets/portfolio/cvc-top-4.webp' | relative_url }}" alt="Predicted activities over time for attempt 4" width="890" height="252" loading="lazy">
<figcaption>Attempt 4 · 3/9 expert timestamps matched · 14 label switches</figcaption></figure>
  </div>
  <div id="cvc-time-4" data-explorer-panel class="portfolio-explorer-panel">
<figure><img src="{{ '/assets/portfolio/cvc-top-5.webp' | relative_url }}" alt="Predicted activities over time for attempt 5" width="890" height="252" loading="lazy">
<figcaption>Attempt 5 · 6/11 expert timestamps matched · 67 label switches</figcaption></figure>
  </div>
  <div id="cvc-time-5" data-explorer-panel class="portfolio-explorer-panel">
<figure><img src="{{ '/assets/portfolio/cvc-top-6.webp' | relative_url }}" alt="Predicted activities over time for attempt 6 · partial" width="890" height="252" loading="lazy">
<figcaption>Attempt 6 · partial · 2/3 expert timestamps matched · 16 label switches</figcaption></figure>
  </div>
</div>

Each color represents a predicted step at two-second intervals. Green dots mark agreement with an expert and red crosses mark disagreement. Time starts at the beginning of each attempt. This run used seed 42.

<ul class="cvc-key">
<li><span style="background:#406D8C"></span>Sterile barriers and field setup</li>
<li><span style="background:#60A69D"></span>Skin antisepsis</li>
<li><span style="background:#AC7092"></span>Draping</li>
<li><span style="background:#D6A137"></span>Instrument and catheter preparation</li>
<li><span style="background:#227568"></span>Vascular access and confirmation</li>
<li><span style="background:#8777BA"></span>Guidewire handling and confirmation</li>
<li><span style="background:#C96840"></span>Incision and dilation</li>
<li><span style="background:#A47C49"></span>Catheter placement</li>
<li><span style="background:#92A9B7"></span>Standalone ultrasound scanning</li>
</ul>

## When should a model defer?

I’m investigating whether tracking the object in a person’s hand over time can help distinguish similar steps. I also want to identify when a camera angle hides too much of the action to give reliable feedback. Recognizing an activity is only a first step toward assessing how well someone performed it.

<details class="cvc-note" markdown="1">
<summary>Earlier pilots · fine-tuning, prior labels and cropping</summary>

**One held-out recording.** I trained on one operator’s recording and evaluated on 176 annotated targets from a second recording. Macro F1 was 0.463 for base Qwen and 0.548 for the lower-learning-rate LoRA adapter. These targets come from a single test video, so the difference may be specific to that recording.

**A human-assisted baseline.** On the same **162 targets** with a supplied prior label, I measured **69.1% accuracy** without context and **73.5%** with protocol context. Simply repeating the supplied prior label reached **92.0%**. That label came from my manual annotations, and nearby timestamps often shared an activity. The baseline showed how much information the prior already supplied, so I interpreted the context gain as a human-assisted result.

**Visual inputs.** I tested where the model should look. Hand-centered cropping raised accuracy from **32.5% to 39.2%** on the same **166 held-out frames**. In a separate **256-frame pilot**, Qwen3-VL achieved **62.9%** on original images, **60.9%** with boxes, and **60.5%** with boxes and object names. In the example below, the overlay marks nearby objects but changes a correct access/catheter manipulation prediction to sterile preparation.

<div class="portfolio-cvc-pair">
  {% include portfolio-figure.liquid src="/assets/portfolio/cvc-original-slide127.webp" alt="Original frame showing gloved hands working beside the mannequin." caption="Original frame · Access/catheter manipulation (correct)" %}
  {% include portfolio-figure.liquid src="/assets/portfolio/cvc-annotated-slide127.webp" alt="The same frame with colored bounding boxes for the hands, drape, gown, and sterile package." caption="Frame with boxes and names · Sterile preparation" %}
</div>

<details>
  <summary>See the hand-centered cropping confusion matrices</summary>
  {% include portfolio-figure.liquid src="/assets/portfolio/cvc-four-class-comparison.webp" alt="Paired confusion matrices for 166 held-out frames with 32.5 percent accuracy on original images and 39.2 percent after cropping." caption="Original and hand-centered inputs for the separate 166-frame comparison." %}
</details>

</details>

## Visual diagnostics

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
    <p>I tried a more specific vocabulary so the annotations could distinguish ultrasound equipment, the mannequin target, hands, and preparation materials. The examples show the vocabulary trial.</p>
  </div>
</div>
