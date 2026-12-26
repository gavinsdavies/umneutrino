---
title: Software and tutorials
layout: page
description: Open neutrino software and student tutorials from the University of Mississippi.
permalink: /software/
---
# Software and tutorials

{% for s in site.data.software %}
<section class="split" id="{{ s.section | slugify }}">
<div>
<h2>{{ s.section }}</h2>
{% if s.intro %}<p>{{ s.intro }}</p>{% endif %}
</div>
<ul class="rows">
{%- for i in s.items %}
<li>
<h3><a href="{{ i.url }}">{{ i.name }}</a></h3>
<p>{{ i.text }}</p>
{% if i.links %}<p class="links">{% for l in i.links %}<a href="{{ l.url }}">{{ l.name }}</a>{% endfor %}</p>{% endif %}
</li>
{%- endfor %}
</ul>
</section>
{% endfor %}
