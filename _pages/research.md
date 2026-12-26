---
title: Research
layout: page
section: research
description: The neutrino experiments our groups work on.
permalink: /research/
---
# Experiments

<ul class="rows">
{%- for e in site.data.research %}
<li class="row-pic row-link">
<div>
<h2><a href="{{ e.page | relative_url }}">{{ e.name }}</a></h2>
<p>{{ e.blurb }}</p>
</div>
{% if e.photo %}<img class="logo" src="{{ '/assets/images/logopic/' | append: e.photo | relative_url }}" alt="">{% endif %}
</li>
{%- endfor %}
</ul>
