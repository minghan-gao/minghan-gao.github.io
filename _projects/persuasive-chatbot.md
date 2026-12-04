---
layout: research-project
demo_id: chat
title: A Group Chatbot for Health Misinformation
description: A research platform for evaluating how a chatbot can respond to health misconceptions during a group discussion.
importance: 6
category: research
img: /assets/portfolio/covers/chatbot.webp
image_alt: Four-stage study flow showing introduction, conversation monitoring, factual responses, and discussion wrap-up.
period: "September–December 2023"
institution: Cornell University
people: "Advisor: Susan Fussell"
contribution: "Evaluated messages for the study and implemented the participant-facing React group chat interface."
---

<div class="project-context">Cornell University · Research Assistant<br>With Susan Fussell and Tuan-he Lee</div>

We designed a group chat platform to study how a chatbot could detect and correct health misinformation during a conversation. The chatbot monitored messages for a set of pre-identified misconceptions. When one came up, it could contribute fact-checked information from credible sources and give participants room to respond.

{% include portfolio-figure.liquid src="/assets/portfolio/chatbot-study-flow.webp" alt="Study diagram showing how the bot introduces itself, monitors discussion for pre-identified misconceptions, responds with evidence, and wraps up the discussion." caption="The study flow, from introducing the chatbot to deciding when to respond and closing the group discussion." %}

## How the conversation worked

Participants began by discussing a health-related prompt. The chatbot introduced its role, then monitored the exchange. If it detected a targeted misconception, it could address the claim with a factual response and invite further discussion. The timing mattered because participants were also responding to one another.

## Try a conversation

Choose a message and see when the chatbot joins the discussion. This fictional exchange illustrates the intervention logic used in our research platform.

<div class="portfolio-explorer portfolio-chat-demo" id="chatbot-demo" data-portfolio-explorer>
  <h3>Group discussion</h3>
  <div class="portfolio-message portfolio-message-bot">
    <span class="portfolio-message-speaker">Chatbot</span>
    <p>I’ll read along as you discuss how you decide whether a health claim is credible.</p>
  </div>
  <div class="portfolio-explorer-controls" data-explorer-controls hidden role="group" aria-label="Choose the next participant message">
    <button type="button" data-show="chatbot-evidence-question" aria-controls="chatbot-evidence-question">Ask about the evidence</button>
    <button type="button" data-show="chatbot-misconception" aria-controls="chatbot-misconception">Make a claim about evidence</button>
  </div>
  <div class="portfolio-explorer-panel" id="chatbot-evidence-question" data-explorer-panel>
    <div class="portfolio-message portfolio-message-participant">
      <span class="portfolio-message-speaker">Participant</span>
      <p>What kind of evidence would make a claim about that product convincing?</p>
    </div>
    <p class="portfolio-chat-outcome"><strong>The conversation continues.</strong> The chatbot waits while participants discuss the question.</p>
  </div>
  <div class="portfolio-explorer-panel" id="chatbot-misconception" data-explorer-panel>
    <div class="portfolio-message portfolio-message-participant">
      <span class="portfolio-message-speaker">Participant</span>
      <p>If someone says a product helped them, that shows the product caused the improvement.</p>
    </div>
    <div class="portfolio-message portfolio-message-bot">
      <span class="portfolio-message-speaker">Chatbot</span>
      <p>That tells us what one person experienced. By itself, it can’t tell us whether the product caused the change. What other evidence would help you check?</p>
    </div>
    <p class="portfolio-chat-outcome"><strong>The chatbot steps in.</strong> The message matches the example misconception and the reply invites the group to keep talking.</p>
  </div>
</div>

## My contribution

I evaluated messages as part of developing the intervention and implemented the responsive React interface participants used for the group discussion. I also integrated GPT-4 into the interface and implemented conversation logging for later research review.
