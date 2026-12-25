---
layout: default
title: "Publications"
permalink: /publications/
excerpt: "Publications by Miles Q. Li on AI agent safety, LLM security, post-training, interpretability, and malware detection."
---
{% assign sorted_pubs = site.publications | sort: "rank" %}

<section class="section section--first">
<div class="section__head">
<h1 class="section__title section__title--page">Publications <span id="pub-count" class="brand__sub">({{ sorted_pubs | size }} of {{ sorted_pubs | size }})</span></h1>
<div class="pub-head-actions">
<div class="filter-pills" role="group" aria-label="Sort publications">
<button type="button" class="filter-pill is-active" data-pub-sort="rank">Selected first</button>
<button type="button" class="filter-pill" data-pub-sort="date">By date</button>
</div>
<a class="section__action" href="{{ site.author.googlescholar }}" target="_blank" rel="noopener">Google Scholar</a>
</div>
</div>
<div class="pub-controls">
<div class="filter-pills" role="group" aria-label="Filter publications by category">
<button type="button" class="filter-pill is-active" data-pub-filter="All">All</button>
<button type="button" class="filter-pill" data-pub-filter="Agentic Safety &amp; LLMs">Agentic Safety &amp; LLMs</button>
<button type="button" class="filter-pill" data-pub-filter="Cybersecurity &amp; Malware">Cybersecurity &amp; Malware</button>
<button type="button" class="filter-pill" data-pub-filter="Interpretability &amp; NLP">Interpretability &amp; NLP</button>
</div>
<input id="pub-search" class="search-input" type="search" placeholder="Filter by title, venue, year..." aria-label="Filter publications">
</div>
<div id="pub-list">
{% for pub in sorted_pubs %}
{% include pub-row.html pub=pub %}
{% endfor %}
</div>
<p id="pub-empty" class="pub-empty" hidden>No matching publications.</p>
</section>
