---
title: People
layout: page
description: Faculty, postdocs, students and alumni of the neutrino groups at the University of Mississippi.
permalink: /team/
---
# People

{% include people.html role="faculty" %}

The postdocs, students and alumni below are in the [Davies group]({{ '/research/davies/' | relative_url }}).
{: .mt-5 .mb-0}

## Postdocs
{: .mt-4}

{% include people.html role="postdoc" %}

## Graduate students

{% include people.html role="grad" %}

## Undergraduates

{% include people.html role="undergrad" %}

## Alumni

{% include alumni-table.html %}

## High school visitors

<ul>{% for member in site.data.alumni_visitors %}<li>{{ member.name }}</li>{% endfor %}</ul>

{% include team-map.html %}
