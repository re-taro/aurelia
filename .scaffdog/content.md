---
name: 'content'
root: 'contents'
output: '.'
ignore: []
questions:
  title: 'Title:'
  description: 'Description:'
  tags: 'Tags (comma separated):'
---

# Variables

- id: `{{ ulid }}`

# `{{ id }}/slug.mdx`

```markdown
---
title: {{ inputs.title | quote }}
description: {{ inputs.description | quote }}
tags: {{ inputs.tags | tags }}
publishedAt: {{ now }}
---

```
