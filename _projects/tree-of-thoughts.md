---
layout: research-project
title: Improving Tree of Thoughts with Batching and Refinement
description: A study of evaluator cost, search accuracy, and revision in language-model reasoning.
importance: 3
category: project
period: Fall 2026
institution: Cornell University · CS 4782
img: /assets/portfolio/covers/tree-of-thoughts.webp
image_alt: Poster diagram comparing direct prompting, chain of thought, self-consistency, and Tree of Thoughts.
repo_url: https://github.com/Y1hhnn/CS4782_Team78
poster: /assets/portfolio/tree-of-thoughts-poster.pdf
---

<div class="project-context">Cornell University · CS 4782 · Team project with Warren Hua, Zhichun Zhang, and Yihan Zhao</div>

We reproduced Tree of Thoughts on the Game of 24, mini crosswords, and creative writing. We tested how batching candidate evaluations trades off model calls against solution accuracy, and explored whether a separate refinement pass improved the coherence of generated writing.

[Open the full-resolution poster]({{ page.poster | relative_url }}) · [View the code on GitHub](https://github.com/Y1hhnn/CS4782_Team78)

{% include portfolio-figure.liquid src="/assets/portfolio/tree-of-thoughts-poster.webp" link=page.poster class="portfolio-poster" alt="Full project poster showing the Tree of Thoughts method, batching experiments, Game of 24 results, and creative writing refinement. Open the PDF to zoom." caption="Open the poster to read the figures and tables at full resolution." %}

## Two experiments from the poster

- **Game of 24.** We compared scoring branches individually with scoring several in one model call. In the 100-puzzle experiment, Gemini 3.1 solved 96% with unbatched evaluation and 88% with full batching. A tie-breaker returned it to 96% in that run.
- **Creative writing.** We added a revision step to direct prompting, chain of thought, and Tree of Thoughts, then compared each baseline with its refined version using coherence scores. The poster shows the scores by prompting method.
