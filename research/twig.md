---
layout: research-note
permalink: /research/twig/
order: 1
project: Twig
period: May 2026
title: Four fixes in two releases
description: How four reports about the Twig profiler and sandbox were addressed in releases one week apart.
cves:
  CVE-2026-47730: https://symfony.com/blog/cve-2026-47730-xss-in-profiler-htmldumper-via-unescaped-template-and-profile-names
  CVE-2026-47732: https://symfony.com/blog/cve-2026-47732-sandbox-multiple-tostring-policy-bypasses-via-unguarded-string-coercion-points
  CVE-2026-48805: https://symfony.com/blog/cve-2026-48805-sandbox-state-regression-in-deprecated-internal-wrappers-in-src-resources-core-php
  CVE-2026-48806: https://symfony.com/blog/cve-2026-48806-sandbox-tostring-policy-bypass-via-dynamic-mapping-keys
---

In May 2026, Twig shipped fixes for four issues I reported. The first release fixed a problem in the profiler and tightened the sandbox. A week later, the team shipped two more sandbox fixes.

## Twig 3.26.0 · May 20

The profiler builds an HTML report. Template and profile names appear as labels in that report, so the browser should display them as plain text. Twig hadn't been escaping those names consistently. [CVE-2026-47730]({{ page.cves.CVE-2026-47730 }}) covers the resulting cross-site scripting issue.

The sandbox report was about who gets to call a method. When Twig turns an object into text, it can call a method on that object. The sandbox still needs to check the template’s permissions, even when Twig makes the call on the template’s behalf.

The maintainers grouped several gaps in those checks under [CVE-2026-47732]({{ page.cves.CVE-2026-47732 }}). They credited Anthropic Glasswing and me for the reports.

## Twig 3.27.0 · May 27

The first follow-up, [CVE-2026-48805]({{ page.cves.CVE-2026-48805 }}), had a narrow scope. Some older helper functions lost track of whether the sandbox was active. This affected applications that still called those deprecated helpers directly. Compiled templates were unaffected.

In [CVE-2026-48806]({{ page.cves.CVE-2026-48806 }}), the sandbox was active, but the permission check missed one place where Twig converts a value to text. That inconsistency could expose data the template author lacked permission to see.

That distinction matters for regression tests. One test needs to confirm that the sandbox stays active. Another needs to confirm that it enforces the same rule wherever a value becomes text.
