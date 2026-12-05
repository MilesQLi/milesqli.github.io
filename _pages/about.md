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
<h1 class="hero-editorial__name">Miles Q. Li<span>李琦</span></h1>
<p class="hero-editorial__subtitle">Staff AI Developer &amp; AI Safety Researcher · Tiptree Advanced Systems · Research Associate (Part-time), McGill University</p>
<p class="hero-editorial__bio">I build and secure AI agent systems. At Tiptree Advanced Systems I work on the infrastructure research agents run on: sandboxed code execution, job orchestration across HPC clusters, agent credential and access models, and deep-research agents with tool access. I hold a Ph.D. in Computer Science from McGill University, where I remain a part-time Research Associate.</p>
<p class="hero-editorial__bio">My research spans AI agent safety and LLM security (constraint-violation benchmarks, prompt injection, jailbreaks, red teaming), LLM pre-training and post-training, and earlier work on adversarial robustness, interpretability, and malware detection. I care about the same question from both sides: how to make agents capable, and how to know when they go wrong.</p>
<div class="inline-links">
<a href="https://github.com/MilesQLi" target="_blank" rel="noopener">GitHub</a>
<a href="https://scholar.google.com/citations?user=rmA_GrkAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar</a>
<a href="https://huggingface.co/DrNicefellow" target="_blank" rel="noopener">Hugging Face</a>
<a href="https://lacuna.tiptreesystems.com/author/miles-q-li" target="_blank" rel="noopener">Lacuna</a>
<a href="https://orcid.org/0000-0001-7091-3268" target="_blank" rel="noopener">ORCID</a>
<a href="{{ '/cv/' | relative_url }}">CV</a>
<a href="{{ '/publications/' | relative_url }}">All {{ site.publications | size }} Publications</a>
</div>
</div>
<img class="hero-editorial__avatar" src="{{ '/images/IMG_6635.JPG' | relative_url }}" alt="Miles Q. Li">
</section>

<section class="section section--tight">
<div class="editorial-callout">
<div class="editorial-callout__top">
<h2 class="editorial-callout__title">ODCV-Bench</h2>
<div class="editorial-callout__links">
<a href="https://github.com/McGill-DMaS/ODCV-Bench" target="_blank" rel="noopener"><strong>[GitHub Repo]</strong></a>
<a href="https://www.youtube.com/watch?v=y8YeSp-GZSY&amp;t=665s" target="_blank" rel="noopener">[Opik Interview]</a>
<a href="https://arxiv.org/abs/2512.20798" target="_blank" rel="noopener">[Paper]</a>
</div>
</div>
<p class="editorial-callout__summary">A safety benchmark testing whether autonomous AI agents break explicit rules when doing so helps them hit a goal (outcome-driven constraint violations).</p>
<p class="editorial-callout__evidence"><strong>Used by</strong> Microsoft for MAI Code 2 &amp; MAI Code 2 Flash (<a href="https://microsoft.ai/pdf/MAI-Code-2-And-MAI-Code-2-Flash-Model-Card.pdf#page=7" target="_blank" rel="noopener">model card</a>), the Google DeepMind Language Model Interpretability team in three studies of Gemini models (<a href="https://www.alignmentforum.org/posts/aTcsN5ZZDnMFJvRiG/models-may-behave-worse-when-eval-aware" target="_blank" rel="noopener">eval awareness</a>, <a href="https://www.lesswrong.com/posts/nLrrYweeFxgXACSmS" target="_blank" rel="noopener">post-training</a>, <a href="https://www.lesswrong.com/posts/GTYJRLhqztxKF2v5R/synthetic-document-finetuning-for-instilling-positive-traits" target="_blank" rel="noopener">synthetic document fine-tuning</a>), Fangcun AI for DeepSeek V4.1 Flash (<a href="https://arxiv.org/html/2610.35671v1#S2.SS5.SSS2" target="_blank" rel="noopener">report</a>), and Second Look Research for Olmo 3 (<a href="https://www.lesswrong.com/posts/d9rEnYcfCk4pn2PK8/sft-also-drives-safety-eval-results-in-olmo-3-1" target="_blank" rel="noopener">study</a>).</p>
<p class="editorial-callout__evidence"><strong>Cited in</strong> a <a href="https://cdainstitute.ca/wp-content/uploads/2026/12/CDA-Dec2026_Policy-Paper.pdf#page=6" target="_blank" rel="noopener">CDA Institute policy paper</a> on agentic AI and critical infrastructure. Reached <a href="https://news.ycombinator.com/item?id=46954920" target="_blank" rel="noopener">#1 on Hacker News</a> in February 2026 (544 points, 366 comments).</p>
</div>
</section>

<section class="section">
<div class="section__head">
<h2 class="section__title">Systems &amp; open source</h2>
</div>
<div>
{% for sys in site.data.systems.featured %}
<div class="editorial-sys-row">
<div class="editorial-sys-row__head">
<a class="editorial-sys-row__name" href="{{ sys.url }}" target="_blank" rel="noopener">{{ sys.name | escape }}</a>
<span class="editorial-sys-row__role">{{ sys.status | escape }}</span>
</div>
<p class="editorial-row__desc">{{ sys.description | escape }}</p>
<div class="editorial-row__links">
{% for l in sys.links %}<a href="{{ l.url }}" target="_blank" rel="noopener">[{{ l.label | downcase | escape }}]</a>{% endfor %}
</div>
</div>
{% endfor %}
</div>
<p class="more-open-source"><strong>More open source:</strong> {% for m in site.data.systems.more_open_source %}<a href="{{ m.url }}" target="_blank" rel="noopener">{{ m.label | escape }}</a>{% unless forloop.last %} &middot; {% endunless %}{% endfor %}</p>
</section>

<section class="section">
<div class="section__head">
<h2 class="section__title">Selected publications</h2>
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
<h2 class="section__title">Recent updates</h2>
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
<h2 class="section__title">Beyond research</h2>
<a class="section__action" href="{{ '/portfolio/' | relative_url }}">Photography ({{ site.data.photos | size }})</a>
</div>
<p class="section__note">Landscape photography, modern Chinese poetry, and Hayao Miyazaki's films.</p>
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
