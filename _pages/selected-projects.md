---
layout: page
title: selected projects
permalink: /selected-projects/
description: Interactive robotics, wearable sensing, and language-model experiments.
nav: true
nav_order: 4
---

<link rel="stylesheet" href="{{ '/assets/css/portfolio.css' | relative_url }}">

<div class="portfolio-list" aria-label="Selected course projects">
  {% assign selected_projects = site.projects | where: "category", "project" | sort: "importance" %}
  {% for project in selected_projects %}
    {% include portfolio-entry.liquid project=project %}
  {% endfor %}
</div>
