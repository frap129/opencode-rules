import { describe, expect, it } from 'vitest';
import { parseRuleMetadata } from './rule-metadata.js';

describe('globs/paths parsing', () => {
  it('parses comma-separated globs string', () => {
    const m = parseRuleMetadata('---\nglobs: "src/**/*.ts, *.md"\n---\nx');
    expect(m?.globs).toEqual(['src/**/*.ts', '*.md']);
  });
  it('keeps brace groups intact', () => {
    const m = parseRuleMetadata('---\nglobs: "**/*.{ts,tsx}, *.md"\n---\nx');
    expect(m?.globs).toEqual(['**/*.{ts,tsx}', '*.md']);
  });
  it('falls back to yaml paths list', () => {
    const m = parseRuleMetadata(
      '---\npaths:\n  - "src/**/*.ts"\n  - "lib/**"\n---\nx'
    );
    expect(m?.globs).toEqual(['src/**/*.ts', 'lib/**']);
  });
  it('prefers globs over paths', () => {
    const m = parseRuleMetadata('---\nglobs: a/**\npaths:\n  - b/**\n---\nx');
    expect(m?.globs).toEqual(['a/**']);
  });
});
