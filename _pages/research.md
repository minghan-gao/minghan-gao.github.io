---
layout: page
title: research
permalink: /research/
description: Wearable and health sensing, accessible interaction, and human-centered AI.
nav: true
nav_order: 2
---

<link rel="stylesheet" href="{{ '/assets/css/portfolio.css' | relative_url }}">

<div class="portfolio-list">
  <h2>Featured research</h2>
  {% assign research_projects = site.projects | where: "category", "research" | sort: "importance" %}
  {% assign featured = research_projects | where: "featured", true %}
  {% for project in featured %}
    {% include portfolio-entry.liquid project=project %}
  {% endfor %}
  <h2>More research</h2>
  {% for project in research_projects %}
    {% unless project.featured %}
      {% include portfolio-entry.liquid project=project %}
    {% endunless %}
  {% endfor %}
</div>
