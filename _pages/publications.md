---
title: Publications
layout: page
description: Selected neutrino publications from the University of Mississippi.
permalink: /publications/
---
# Publications

Selected papers. The full list is on [INSPIRE](https://inspirehep.net/authors/1068224).

<ul class="rows">
{%- for p in site.data.publist %}
<li class="row-pic">
<div>
<h2><a href="{{ p.link.url }}">{{ p.title }}</a></h2>
<p>{{ p.authors }}, {{ p.link.display }}</p>
{% if p.description %}<p class="muted">{{ p.description }}</p>{% endif %}
</div>
{% if p.image %}<img src="{{ '/assets/images/pubpic/' | append: p.image | relative_url }}" alt="">{% endif %}
</li>
{%- endfor %}
</ul>
