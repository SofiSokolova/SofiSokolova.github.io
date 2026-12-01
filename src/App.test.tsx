import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { profile, sections } from './content';

// The same markup that scripts/prerender.mjs puts into dist/index.html.
const html = renderToString(<App />);

describe('prerendered page', () => {
  it('shows the name, the status and the summary', () => {
    expect(html).toContain(profile.firstName);
    expect(html).toContain(profile.lastName);
    expect(html).toContain(profile.status);
    expect(html).toContain('NRF Retail');
  });

  it('has a section for every menu link', () => {
    for (const section of sections) {
      expect(html).toContain(`href="#${section.id}"`);
      expect(html).toContain(`id="${section.id}"`);
    }
  });

  it('opens external links in a new tab without leaking the referrer', () => {
    const external = [...html.matchAll(/<a [^>]*href="https:[^"]*"[^>]*>/g)].map(([tag]) => tag);
    expect(external.length).toBeGreaterThan(0);
    for (const tag of external) {
      expect(tag).toContain('target="_blank"');
      expect(tag).toContain('rel="noreferrer"');
    }
  });

  it('gives every image a text alternative', () => {
    const images = [...html.matchAll(/<img [^>]*>/g)].map(([tag]) => tag);
    expect(images.length).toBeGreaterThan(0);
    for (const tag of images) expect(tag).toMatch(/alt="[^"]+"/);
  });
});
