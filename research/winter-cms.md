---
layout: research-note
permalink: /research/winter-cms/
order: 4
project: Winter CMS
period: August 2026
title: Who can edit an attachment’s metadata?
description: A Winter CMS authorization issue affected the titles, descriptions and ordering of attachments.
cves:
  CVE-2026-54256: https://github.com/advisories/GHSA-3277-h8g9-qj5f
---

Suppose I upload a photo to a page I manage. Another editor can upload photos to their own page. Does that give them permission to change the title of mine?

I reported [CVE-2026-54256]({{ page.cves.CVE-2026-54256 }}) because Winter CMS allowed a signed-in backend user to change metadata on attachments outside their control.

## What an editor could change

Consider a gallery whose images have titles, descriptions and a particular order. An unauthorized edit to those fields could pair an image with a misleading description or change which image appears first.

The advisory confirms that users could change metadata and ordering across accounts. It doesn't establish that someone could download the underlying files.

## The fix

Winter CMS published the advisory on August 7 and lists version 1.2.13 of the backend module as patched. The permission that matters here is whether the current editor may change the specific attachment, even if they already have access to the upload widget.
