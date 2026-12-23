(() => {
  const content = document.querySelector('main article[data-toc] > .content');
  if (!content) return;

  const sections = content.querySelectorAll(':scope > h2[id]:not(#overview)');
  if (document.currentScript.hasAttribute('data-inline-toc') && sections.length > 1) {
    const links = document.createElement('nav');
    links.className = 'article-links';
    links.setAttribute('aria-label', 'Article sections');
    for (const heading of sections) {
      const link = document.createElement('a');
      link.href = '#' + heading.id;
      // Older writeups use “1. Name — Category” for the full heading.
      link.textContent = heading.textContent.trim().replace(/^\d+\.\s+(.+)\s+—\s+.+$/, '$1');
      links.append(link);
    }

    // The short intro lists the same titles and remains a fallback without JS.
    const intro = content.querySelector(':scope > .post-intro');
    if (intro) {
      links.id = intro.id;
      intro.replaceWith(links);
    } else {
      content.prepend(links);
    }
  }

  // Keep short examples in the flow. Leave Chirpy's code and copy control together.
  for (const block of content.querySelectorAll('div.highlighter-rouge')) {
    const code = block.querySelector('.rouge-code pre') || block.querySelector('pre');
    if (!code) continue;
    const lines = code.textContent.trimEnd().split('\n').length;
    if (lines < 16) continue;

    const language = block.querySelector('[data-label-text]')?.dataset.labelText;
    const fold = document.createElement('details');
    fold.className = 'code-fold';
    const summary = document.createElement('summary');
    summary.textContent = `${language || 'Code'} · ${lines} lines`;
    block.before(fold);
    fold.append(summary, block);
  }

  // Group each section up to the next heading of the same or higher level.
  // Processing a static list in document order nests subtopics inside challenges.
  const headings = content.querySelectorAll(':scope > :is(h2, h3, h4):not(#overview)');
  for (const heading of headings) {
    const label = heading.querySelector(':scope > span');
    if (!label || !heading.id) continue;
    const section = document.createElement('div');
    section.className = 'section-body';
    section.id = `section-${heading.id}`;
    while (heading.nextElementSibling) {
      const next = heading.nextElementSibling;
      if (next.matches('h1,h2,h3,h4') && next.tagName <= heading.tagName) break;
      section.append(next);
    }
    if (!section.childElementCount) continue;

    heading.after(section);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'section-toggle';
    toggle.setAttribute('aria-controls', section.id);
    toggle.setAttribute('aria-expanded', 'true');
    label.replaceWith(toggle);
    toggle.append(label);
    toggle.addEventListener('click', () => {
      section.hidden = !section.hidden;
      toggle.setAttribute('aria-expanded', String(!section.hidden));
    });
  }

  // Follow links even when the target or one of its parent sections is folded.
  function revealTarget() {
    const target = document.querySelector(':target');
    if (!target || !content.contains(target)) return;
    let panel = target.querySelector(':scope > .section-toggle')
      ? target.nextElementSibling : target;
    let opened = false;
    while ((panel = panel.closest('.section-body[hidden]'))) {
      panel.hidden = false;
      panel.previousElementSibling.querySelector('.section-toggle').setAttribute('aria-expanded', 'true');
      opened = true;
    }
    if (opened) target.scrollIntoView();
  }

  window.addEventListener('hashchange', revealTarget);
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) revealTarget();
  });
})();
