---
layout: research-note
permalink: /research/sap-ui5/
order: 2
project: SAP UI5
period: July and August 2026
title: Theme loading and cross-site scripting
description: Two UI5 reports, one in the Web Components theme loader and one in SAPUI5.
cves:
  CVE-2026-44767: https://github.com/UI5/webcomponents/security/advisories/GHSA-p8gx-753q-v89p
  CVE-2026-66771: https://support.sap.com/en/my-support/knowledge-base/security-notes-news/august-2026.html
---

SAP credited me in its [July and August security updates](https://support.sap.com/en/my-support/knowledge-base/security-notes-news/credits-for-security-researchers.html). The two reports share the UI5 name, which makes it easy to miss that they cover different products.

## UI5 Web Components · July

An application can designate the sites it trusts to supply a theme. That choice matters because a stylesheet controls where buttons appear, which labels are visible and how the page presents information.

The theme loader could accept a stylesheet from outside the configured list. The UI5 team fixed the origin check in version 2.21.0 of the Web Components base package. The advisory tracks this as [CVE-2026-44767]({{ page.cves.CVE-2026-44767 }}).

## SAPUI5 · August

The second report concerned cross-site scripting in SAPUI5. A browser could interpret content as executable script in the context of the application. SAP published [CVE-2026-66771]({{ page.cves.CVE-2026-66771 }}) in its August security bulletin under Note 3772071.

If you maintain an application that uses both, track the two updates separately. Checking the version of the Web Components package tells you nothing about whether the SAPUI5 update has been applied.
