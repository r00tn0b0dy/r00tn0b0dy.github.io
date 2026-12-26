---
layout: research-note
permalink: /research/october-cms/
order: 3
project: October CMS
period: September 2026
title: The limits of Safe Mode
description: What a Safe Mode issue meant for sites that let editors change templates in October CMS.
cves:
  CVE-2026-46696: https://github.com/octobercms/october/security/advisories/GHSA-xv9m-fm3w-8w5x
---

Imagine running a demo site where visitors can sign in as editors and change the layout of a page. You want them to see their changes immediately. You also want the rest of the application to remain off limits.

October CMS offers Safe Mode for situations like this. My report, [CVE-2026-46696]({{ page.cves.CVE-2026-46696 }}), concerned the permissions an editor retained while Safe Mode was on.

## What the editor could reach

The editor already had permission to change template markup. The problem was that the template still had access to application data and session state beyond what the editor needed to render a page. That put data belonging to other parts of the site at risk.

That editing permission is an important limit on the impact. A visitor who could only read published pages lacked the access required for this issue.

## The fix

The October CMS team restricted what templates could do in Safe Mode. Its September 13 advisory lists two patched releases, 3.7.17 for sites on version 3 and 4.2.23 for sites on version 4.
