---
layout: research-note
permalink: /research/dotnet-watch/
order: 0
project: Microsoft .NET
period: November 2026
title: A race condition in dotnet watch
description: How the .NET SDK protects temporary solution files during a build on a shared machine.
cves:
  CVE-2026-114155: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114155
---

Microsoft credited me alongside seven other researchers in its November advisory for [CVE-2026-114155]({{ page.cves.CVE-2026-114155 }}).

On Linux and macOS, `dotnet watch` could generate a temporary solution file that another local user could change before the build read it. On a shared machine, that meant one user could influence a build running under someone else's account.

## What changed

The .NET SDK now creates these files in a private directory and prevents changes while the build reads them. The [.NET team’s advisory](https://github.com/dotnet/announcements/issues/502) lists SDK versions 10.0.404 and 11.0.100 as the first releases with the fix.
