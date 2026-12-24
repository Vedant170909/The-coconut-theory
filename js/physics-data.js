/* ============================================================================
   THE COCONUT TREE — Shared Physics Constants & Scientific Formatters
   Sources: CODATA 2022 gravitational constant & NASA Planetary Fact Sheet
   ============================================================================ */

(function (global) {
  'use strict';

  const G_STANDARD = 6.67430e-11; // N·m²/kg²
  const EARTH_MASS = 5.97217e24;  // kg
  const EARTH_RADIUS = 6.371e6;   // m
  const EARTH_G = 9.80665;        // m/s² (standard gravity for kgf reference)
  const COCONUT_MASS = 1.5;       // kg (average mature husked coconut ~1.4–1.6 kg)
  const AU_METERS = 1.495978707e11;

  /**
   * Planetary catalog with NASA Fact Sheet surface/1-bar gravity values,
   * masses, equatorial radii (used where GM/R² matches 1-bar gravity best),
   * ink-journal spot colors, and fun context notes.
   */
  const PLANETS = [
    {
      id: 'mercury',
      name: 'Mercury',
      g: 3.70,
      massEarth: 0.0553,
      massKg: 3.3011e23,
      radiusEarth: 0.3829,
      radiusM: 2.4397e6,
      color: '#a8a49c',
      accent: '#ff5c1a',
      skyTop: '#f1efe9',
      skyBottom: '#dedad0',
      groundFill: '#c9c4b9',
      tagline: 'Tiny, dense, iron-cored world.',
      funFact: 'Even though Mercury is tiny, its huge iron core makes it almost as heavy per cubic metre as Earth.',
      surfaceType: 'craters'
    },
    {
      id: 'venus',
      name: 'Venus',
      g: 8.87,
      massEarth: 0.8150,
      massKg: 4.8675e24,
      radiusEarth: 0.9499,
      radiusM: 6.0518e6,
      color: '#f2ca52',
      accent: '#ff5c1a',
      skyTop: '#fff3c4',
      skyBottom: '#f4df90',
      groundFill: '#dfc57a',
      tagline: "Earth's near-twin in size and mass.",
      funFact: 'Because Venus is slightly smaller and less massive than Earth, you would weigh about 9.5% less there.',
      surfaceType: 'clouds'
    },
    {
      id: 'earth',
      name: 'Earth',
      g: 9.81,
      massEarth: 1.0000,
      massKg: 5.9722e24,
      radiusEarth: 1.0000,
      radiusM: 6.3710e6,
      color: '#18a558',
      accent: '#0070ff',
      skyTop: '#faf8f2',
      skyBottom: '#e3f1ff',
      groundFill: '#b9e3c6',
      tagline: 'Home base — where coconuts fall!',
      funFact: 'Our reference gravity: 9.81 m/s² means every falling second adds ~35 km/h of speed (ignoring air drag).',
      surfaceType: 'earth'
    },
    {
      id: 'mars',
      name: 'Mars',
      g: 3.72,
      massEarth: 0.1074,
      massKg: 6.4171e23,
      radiusEarth: 0.5320,
      radiusM: 3.3895e6,
      color: '#ff5c1a',
      accent: '#ff5c1a',
      skyTop: '#fff0e8',
      skyBottom: '#ffd5c0',
      groundFill: '#e89c78',
      tagline: 'The dusty red low-gravity frontier.',
      funFact: 'Mars has almost the exact same surface gravity as Mercury — even though Mars has nearly double the mass!',
      surfaceType: 'dunes'
    },
    {
      id: 'jupiter',
      name: 'Jupiter',
      g: 24.79,
      massEarth: 317.83,
      massKg: 1.8982e27,
      radiusEarth: 11.209,
      radiusM: 7.1492e7,
      color: '#e59a5b',
      accent: '#ff5c1a',
      skyTop: '#f8efe3',
      skyBottom: '#ebd3b4',
      groundFill: '#d9a473',
      tagline: 'King of mass — 2.53× Earth gravity.',
      funFact: 'Jupiter holds 2.5× more mass than all other planets combined, making a falling coconut hit like a cannonball.',
      surfaceType: 'bands'
    },
    {
      id: 'saturn',
      name: 'Saturn',
      g: 10.44,
      massEarth: 95.16,
      massKg: 5.6834e26,
      radiusEarth: 9.449,
      radiusM: 6.0268e7,
      color: '#ffe135',
      accent: '#0070ff',
      skyTop: '#fffbe2',
      skyBottom: '#f2e6a4',
      groundFill: '#e0d28b',
      tagline: '95× Earth mass, yet almost 1× gravity!',
      funFact: 'Why is Saturn only 1.06× Earth gravity? Its giant radius keeps its cloud tops far from its centre (÷ r²!).',
      surfaceType: 'rings'
    },
    {
      id: 'uranus',
      name: 'Uranus',
      g: 8.69,
      massEarth: 14.54,
      massKg: 8.6810e25,
      radiusEarth: 4.007,
      radiusM: 2.5559e7,
      color: '#6ec8e6',
      accent: '#0070ff',
      skyTop: '#edf8fc',
      skyBottom: '#cbe9f5',
      groundFill: '#9fd4e8',
      tagline: 'Tilted ice giant with lighter pull.',
      funFact: 'Uranus is 14.5× Earth’s mass, yet its wide radius lowers its cloud-top gravity below Earth’s!',
      surfaceType: 'ice'
    },
    {
      id: 'neptune',
      name: 'Neptune',
      g: 11.15,
      massEarth: 17.15,
      massKg: 1.0241e26,
      radiusEarth: 3.883,
      radiusM: 2.4764e7,
      color: '#0070ff',
      accent: '#ffe135',
      skyTop: '#e7f0ff',
      skyBottom: '#c2d9ff',
      groundFill: '#7fb0ff',
      tagline: 'Windy, dense cobalt ice giant.',
      funFact: 'Slightly smaller and heavier than Uranus, Neptune packs a stronger pull — about 14% above Earth.',
      surfaceType: 'storms'
    }
  ];

  const PLANET_MAP = {};
  PLANETS.forEach(function (p) {
    PLANET_MAP[p.id] = p;
  });

  const CHAPTERS = [
    { id: 'page-1', num: 1, roman: 'I', short: '1', label: 'The Coconut Tree', color: '#ffe135', ink: '#111111', theme: 'paper' },
    { id: 'page-2', num: 2, roman: 'II', short: '2', label: 'Alternate Newton', color: '#ff5c1a', ink: '#ffffff', theme: 'paper' },
    { id: 'page-3', num: 3, roman: 'III', short: '3', label: 'What Is Gravity?', color: '#18a558', ink: '#ffffff', theme: 'paper' },
    { id: 'page-4', num: 4, roman: 'IV', short: '4', label: 'Planetary Weight', color: '#0070ff', ink: '#ffffff', theme: 'paper' },
    { id: 'page-5', num: 5, roman: 'V', short: '5', label: 'Planetary Gravity', color: '#101114', ink: '#ffe135', theme: 'chalk' },
    { id: 'page-6', num: 6, roman: 'VI', short: '6', label: 'Universal Law', color: '#ffe135', ink: '#111111', theme: 'paper' }
  ];

  const SUPER_MAP = {
    '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
  };

  function toSuperscript(num) {
    return String(num).replace(/[-0-9]/g, function (c) {
      return SUPER_MAP[c] || c;
    });
  }

  /**
   * Formats a number cleanly in readable scientific notation: e.g. 1.98 × 10²⁰
   */
  function formatSci(val, sigFigs) {
    const sf = sigFigs || 3;
    if (!Number.isFinite(val)) return '—';
    if (val === 0) return '0';
    const abs = Math.abs(val);
    if (abs >= 0.01 && abs < 10000) {
      if (abs >= 100) return val.toFixed(1).replace(/\.0$/, '');
      if (abs >= 10) return val.toFixed(2).replace(/\.?0+$/, '');
      return val.toFixed(sf - 1).replace(/\.?0+$/, '');
    }
    const exp = Math.floor(Math.log10(abs));
    const mantissa = (val / Math.pow(10, exp)).toFixed(sf - 1);
    return mantissa + ' × 10' + toSuperscript(exp);
  }

  /**
   * Returns HTML string with real <sup> exponent tags for formula displays.
   */
  function formatSciHTML(val, sigFigs) {
    const sf = sigFigs || 3;
    if (!Number.isFinite(val)) return '—';
    if (val === 0) return '0';
    const abs = Math.abs(val);
    if (abs >= 0.01 && abs < 10000) {
      if (abs >= 100) return val.toFixed(1).replace(/\.0$/, '');
      if (abs >= 10) return val.toFixed(2).replace(/\.?0+$/, '');
      return val.toFixed(sf - 1).replace(/\.?0+$/, '');
    }
    const exp = Math.floor(Math.log10(abs));
    const mantissa = (val / Math.pow(10, exp)).toFixed(sf - 1);
    return mantissa + ' × 10<sup>' + exp + '</sup>';
  }

  function formatDistance(meters) {
    if (meters < 1000) return meters.toFixed(meters < 10 ? 2 : 1) + ' m';
    const km = meters / 1000;
    if (km < 1e6) return km.toLocaleString('en-US', { maximumFractionDigits: km < 100 ? 1 : 0 }) + ' km';
    if (meters >= 0.05 * AU_METERS) {
      return (meters / AU_METERS).toFixed(2) + ' AU (' + formatSci(km, 3) + ' km)';
    }
    return formatSci(km, 3) + ' km';
  }

  function compareMassLabel(kg) {
    if (kg < 0.3) return '≈ a small apple';
    if (kg < 4) return '≈ ' + (kg / COCONUT_MASS).toFixed(kg < 2 ? 1 : 0) + ' coconut' + (kg >= 2.25 ? 's' : '');
    if (kg < 180) return '≈ ' + (kg / 70).toFixed(1) + ' humans';
    if (kg < 1e5) return '≈ ' + (kg / 1500).toFixed(1) + ' cars';
    if (kg < 1e12) return '≈ an ocean liner / mountain';
    if (kg < 1e18) return '≈ a large asteroid';
    if (kg < 1e22) return '≈ a tiny moon';
    if (kg < 3e23) return '≈ ' + (kg / 7.342e22).toFixed(1) + ' Moons';
    if (kg < 3e25) return '≈ ' + (kg / EARTH_MASS).toFixed(2) + ' Earths';
    if (kg < 1e28) return '≈ ' + (kg / 1.8982e27).toFixed(2) + ' Jupiters';
    if (kg < 1e29) return '≈ a brown dwarf';
    return '≈ ' + (kg / 1.9885e30).toFixed(2) + ' Suns';
  }

  global.CoconutPhysics = {
    G_STANDARD: G_STANDARD,
    EARTH_MASS: EARTH_MASS,
    EARTH_RADIUS: EARTH_RADIUS,
    EARTH_G: EARTH_G,
    COCONUT_MASS: COCONUT_MASS,
    AU_METERS: AU_METERS,
    PLANETS: PLANETS,
    PLANET_MAP: PLANET_MAP,
    CHAPTERS: CHAPTERS,
    formatSci: formatSci,
    formatSciHTML: formatSciHTML,
    formatDistance: formatDistance,
    compareMassLabel: compareMassLabel
  };
})(window);
