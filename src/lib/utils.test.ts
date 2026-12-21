import { hex2rgba } from './utils';

describe('hex2rgba', () => {
  it('turns a hex color into rgba with the given alpha', () => {
    expect(hex2rgba('#ad6e54', 0.5)).toBe('rgba(173,110,84,0.5)');
  });

  it('defaults alpha to 1 and accepts a missing #', () => {
    expect(hex2rgba('17191a')).toBe('rgba(23,25,26,1)');
  });

  it('rejects anything that is not a 6-digit hex color', () => {
    expect(() => hex2rgba('#fff')).toThrow('Not a 6-digit hex color');
  });
});
