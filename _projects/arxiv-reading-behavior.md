---
layout: research-project
title: arXiv reading behavior
description: Large-scale analysis of how referral pathways shape scholarly discovery and reading.
importance: 5
category: research
img: /assets/portfolio/covers/arxiv.webp
image_alt: A stack of scholarly papers beside the words “How readers find papers.”

period: "June–August 2024"
institution: "Cornell University"
people: "Advisor: Yian Yin"
contribution: "Filtered automated traffic and constructed user-level reading timelines to analyze scholarly discovery and engagement."
---

<div class="project-context">
  June–August 2024 · Research Intern<br>
  Cornell University<br>
  With Professor Yian Yin
</div>

## Overview

I examined activity logs covering 4.8 million arXiv users to understand how referral sources shape what readers encounter. I built a timeline for each user that connected paper IDs, access dates, referrers, and whether the logged visit reached an abstract or a full article. I used monthly activity distributions to identify and filter potentially automated traffic before comparing sources.

## My contribution

- Filtered automated traffic to focus on consistent human readers.
- Built structured user timelines combining paper access dates, referral sources, and engagement depth.
- Analyzed referral-driven patterns in reading recency, team composition, and paper visibility.

## What the referral patterns showed

Readers arriving through sources such as Google and Bing more often reached older papers in this analysis. Other sources skewed toward more recent papers. I also compared visits referred by Twitter and Google Scholar and examined how team size differed by referral channel. The logs describe access behavior, so the results are about patterns of discovery and engagement as captured by arXiv.

## Research poster

[Open the research poster]({{ '/assets/portfolio/arxiv-poster.pdf' | relative_url }})

{% include portfolio-figure.liquid src="/assets/portfolio/arxiv-poster.webp" link="/assets/portfolio/arxiv-poster.pdf" alt="Poster presenting user filtering, timeline construction, and arXiv referral patterns." caption="Research poster with the data filtering steps, timeline structure, and referral comparisons." %}
