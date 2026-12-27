---
title: Neutrino physics at the University of Mississippi
layout: default
description: Three research groups at the University of Mississippi studying neutrinos with NOvA, DUNE, EMPHATIC and IceCube.
permalink: /
---
<header class="hero" markdown="0">
<div class="container"><div class="row gy-4 align-items-center">
<div class="col-lg-5">
<h1>Neutrino physics at the University of Mississippi</h1>
<p class="lead-line">Three research groups study how neutrinos change flavor, using beams from Fermilab and the ice at the South Pole.</p>
<div class="hero-actions"><a class="btn btn-primary" href="{{ '/research/' | relative_url }}">See our research</a><a class="second-link" href="{{ '/vacancies' | relative_url }}">Join us</a></div>
</div>
<div class="col-lg-7">{% include oscillation-figure.html %}</div>
</div></div>
</header>
<main id="main" class="container" markdown="0">
<div class="row gy-4">
{%- for group in site.data.groups %}
<div class="col-md-4">
<h2 class="h3 mt-0"><a href="{{ '/research/' | append: group.key | append: '/' | relative_url }}">{{ group.name }}</a></h2>
<p class="mb-0">{{ group.summary }}</p>
</div>
{%- endfor %}
</div>
<h2>News</h2>
<ul class="rows">
{%- for item in site.data.news limit:4 %}{% include news-item.html %}{% endfor %}
</ul>
<p class="mt-3"><a href="{{ '/allnews.html' | relative_url }}">All news</a></p>
</main>
