---
layout: default
permalink: /
excerpt: "Staff AI Developer & AI Safety Researcher at Tiptree Advanced Systems and Research Associate (Part-time) at McGill University."
redirect_from:
  - /about/
  - /about.html
---
{% assign selected_pubs = site.publications | where: "selected", true | sort: "rank" %}
{% assign featured_photos = site.data.photos | where: "featured", true %}

<section class="hero-editorial">
<div>
<p class="hero-eyebrow">AI Agent Systems / AI Safety / LLM Security</p>
<h1 class="hero-editorial__name">Miles Q. Li<span>李琦</span></h1>
<p class="hero-editorial__bio">I build and secure AI agent systems. At Tiptree Advanced Systems I work on the infrastructure research agents run on: sandboxed code execution, job orchestration across HPC clusters, agent credential and access models, and deep-research agents with tool access. I hold a Ph.D. in Computer Science from McGill University, where I remain a part-time Research Associate.</p>
<p class="hero-editorial__bio">My research spans AI agent safety and LLM security (constraint-violation benchmarks, prompt injection, jailbreaks, red teaming), LLM pre-training and post-training, and earlier work on adversarial robustness, interpretability, and malware detection. I care about the same question from both sides: how to make agents capable, and how to know when they go wrong.</p>
<div class="chip-links">
<a class="chip-link" href="https://github.com/MilesQLi" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>GitHub</a>
<a class="chip-link" href="https://scholar.google.com/citations?user=rmA_GrkAAAAJ&amp;hl=en" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>Google Scholar</a>
<a class="chip-link" href="https://huggingface.co/DrNicefellow" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2"/><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/></svg>Hugging Face</a>
<a class="chip-link" href="https://lacuna.tiptreesystems.com/author/miles-q-li" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>Lacuna</a>
<a class="chip-link" href="https://orcid.org/0000-0001-7091-3268" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="9" y1="10" x2="9" y2="16"/><circle cx="9" cy="7.5" r="0.8" fill="currentColor" stroke="none"/><path d="M12.5 10h2a2.5 2.5 0 0 1 0 5h-2v-5z"/></svg>ORCID</a>
<a class="chip-link" href="{{ '/cv/' | relative_url }}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>CV</a>
<a class="chip-link" href="{{ '/publications/' | relative_url }}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>{{ site.publications | size }} Papers</a>
</div>
</div>
<aside class="hero-aside">
<img class="hero-editorial__avatar" src="{{ '/images/IMG_6635.JPG' | relative_url }}" data-wink-src="{{ '/images/IMG_6635_wink.png' | relative_url }}" alt="Miles Q. Li">
<div class="hero-aside__info">
<p class="hero-aside__motto">Making agents capable, and knowing when they go wrong.</p>
<div class="hero-aside__affils">
<div class="hero-affil">
<span class="hero-affil__org">Tiptree Advanced Systems</span>
<span class="hero-affil__role">Staff AI Developer</span>
</div>
<div class="hero-affil">
<span class="hero-affil__org">McGill University</span>
<span class="hero-affil__role">Research Associate (Part-time)</span>
</div>
</div>
</div>
</aside>
</section>

<section class="section section--tight">
<div class="editorial-callout">
<div class="editorial-callout__top">
<h2 class="editorial-callout__title">ODCV-Bench</h2>
<div class="editorial-callout__links">
<a class="callout-chip callout-chip--primary" href="https://github.com/McGill-DMaS/ODCV-Bench" target="_blank" rel="noopener">GitHub Repo</a>
<a class="callout-chip" href="https://www.youtube.com/watch?v=y8YeSp-GZSY&amp;t=665s" target="_blank" rel="noopener">Opik Interview</a>
<a class="callout-chip" href="https://arxiv.org/abs/2512.20798" target="_blank" rel="noopener">Paper</a>
</div>
</div>
<p class="editorial-callout__summary">A safety benchmark testing whether autonomous AI agents break explicit rules when doing so helps them hit a goal (outcome-driven constraint violations).</p>
<p class="editorial-callout__evidence"><strong>Used by</strong> Microsoft for MAI Code 2 &amp; MAI Code 2 Flash (<a href="https://microsoft.ai/pdf/MAI-Code-2-And-MAI-Code-2-Flash-Model-Card.pdf#page=7" target="_blank" rel="noopener">model card</a>), the Google DeepMind Language Model Interpretability team in three studies of Gemini models (<a href="https://www.alignmentforum.org/posts/aTcsN5ZZDnMFJvRiG/models-may-behave-worse-when-eval-aware" target="_blank" rel="noopener">eval awareness</a>, <a href="https://www.lesswrong.com/posts/nLrrYweeFxgXACSmS" target="_blank" rel="noopener">post-training</a>, <a href="https://www.lesswrong.com/posts/GTYJRLhqztxKF2v5R/synthetic-document-finetuning-for-instilling-positive-traits" target="_blank" rel="noopener">synthetic document fine-tuning</a>), Fangcun AI for DeepSeek V4.1 Flash (<a href="https://arxiv.org/html/2610.35671v1#S2.SS5.SSS2" target="_blank" rel="noopener">report</a>), and Second Look Research for Olmo 3 (<a href="https://www.lesswrong.com/posts/d9rEnYcfCk4pn2PK8/sft-also-drives-safety-eval-results-in-olmo-3-1" target="_blank" rel="noopener">study</a>).</p>
<p class="editorial-callout__evidence"><strong>Cited in</strong> a <a href="https://cdainstitute.ca/wp-content/uploads/2026/12/CDA-Dec2026_Policy-Paper.pdf#page=6" target="_blank" rel="noopener">CDA Institute policy paper</a> on agentic AI and critical infrastructure. Reached <a href="https://news.ycombinator.com/item?id=46954920" target="_blank" rel="noopener">#1 on Hacker News</a> in February 2026 (544 points, 366 comments).</p>
</div>
</section>

<section class="section">
<div class="section__head">
<h2 class="section__title"><span class="section__num">01</span>Systems &amp; open source</h2>
</div>
<div class="systems-grid">
{% for sys in site.data.systems.featured %}
<article class="system-card{% if sys.wide %} system-card--wide{% endif %}">
<div class="editorial-sys-row__head">
<a class="editorial-sys-row__name" href="{{ sys.url }}" target="_blank" rel="noopener">{{ sys.name | escape }}</a>
<span class="editorial-sys-row__role">{{ sys.status | escape }}</span>
</div>
<p class="editorial-row__desc">{{ sys.description | escape }}</p>
<div class="editorial-row__links">
{% for l in sys.links %}<a href="{{ l.url }}" target="_blank" rel="noopener">[{{ l.label | downcase | escape }}]</a>{% endfor %}
</div>
</article>
{% endfor %}
</div>
<p class="more-open-source"><strong>More open source:</strong> {% for m in site.data.systems.more_open_source %}<a href="{{ m.url }}" target="_blank" rel="noopener">{{ m.label | escape }}</a>{% unless forloop.last %} &middot; {% endunless %}{% endfor %}</p>
</section>

<section class="section">
<div class="section__head">
<h2 class="section__title"><span class="section__num">02</span>Selected publications</h2>
<a class="section__action" href="{{ '/publications/' | relative_url }}">All {{ site.publications | size }} papers</a>
</div>
<div>
{% for pub in selected_pubs %}
{% include pub-row.html pub=pub %}
{% endfor %}
</div>
</section>

<section class="section">
<div class="section__head">
<h2 class="section__title"><span class="section__num">03</span>Recent updates</h2>
<a class="section__action" href="{{ '/talks/' | relative_url }}">All talks ({{ site.talks | size }})</a>
</div>
<div class="news-list">
{% for item in site.data.updates %}
<div class="news-row">
<span class="news-row__date">{{ item.date | escape }}</span>
<div class="news-row__text">{% if item.url and item.url != '' %}<a href="{{ item.url }}" target="_blank" rel="noopener">{{ item.text | escape }}</a>{% else %}{{ item.text | escape }}{% endif %}</div>
</div>
{% endfor %}
</div>
</section>

<section class="section">
<div class="section__head">
<h2 class="section__title"><span class="section__num">04</span>Beyond research</h2>
<a class="section__action" href="{{ '/portfolio/' | relative_url }}">Photography ({{ site.data.photos | size }})</a>
</div>
<p class="section__note">Landscape photography, modern Chinese poetry, Hayao Miyazaki's films, and a short <a href="{{ '/relax/' | relative_url }}">relaxation video</a> generated with Gemini tools.</p>
<div class="photo-strip">
{% for photo in featured_photos %}
<figure class="photo-card" tabindex="0" role="button" data-lightbox-src="{{ photo.src | relative_url }}" data-lightbox-caption="{{ photo.title | escape }} — {{ photo.location | escape }}. {{ photo.caption | escape }}">
<div class="photo-card__frame"><img src="{{ photo.src | relative_url }}" alt="{{ photo.title | escape }}" loading="lazy"></div>
<figcaption>
<span class="photo-card__title">{{ photo.title | escape }}</span>
<span class="photo-card__loc">{{ photo.location | escape }}</span>
</figcaption>
</figure>
{% endfor %}
</div>
</section>
