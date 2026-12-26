---
title: News
layout: page
description: News from the neutrino groups at the University of Mississippi.
permalink: /allnews.html
---
# News

<div class="filters" data-filters hidden>
<button type="button" data-filter="all" aria-pressed="true">All</button>
<button type="button" data-filter="team" aria-pressed="false">People</button>
<button type="button" data-filter="milestone" aria-pressed="false">Milestones</button>
<button type="button" data-filter="publication" aria-pressed="false">Publications</button>
<button type="button" data-filter="software" aria-pressed="false">Software</button>
<button type="button" data-filter="event" aria-pressed="false">Events</button>
</div>

<ul class="rows">
{%- for item in site.data.news %}{% include news-item.html %}{% endfor %}
</ul>

<script src="{{ '/assets/js/news-filter.js' | relative_url }}" defer></script>
