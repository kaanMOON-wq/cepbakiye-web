export type AccentId = 'emerald' | 'amber' | 'cyan' | 'rose' | 'lavender';

export interface AccentPalette {
  id: AccentId;
  label: string;
  swatch: string;
  dark: {
    accent: string;
    hover: string;
    ink: string;
    soft: string;
    border: string;
    glow: string;
    onAccent: string;
    rgb: [number, number, number];
  };
  light: {
    accent: string;
    hover: string;
    ink: string;
    soft: string;
    border: string;
    glow: string;
    onAccent: string;
    rgb: [number, number, number];
  };
}

export const ACCENT_PALETTES: AccentPalette[] = [
  {
    id: 'emerald',
    label: 'Zümrüt',
    swatch: '#34C78B',
    dark: {
      accent: '#34C78B',
      hover: '#45D69B',
      ink: '#5EE0AD',
      soft: '#10281E',
      border: '#1F4E3A',
      glow: '#5EE6B0',
      onAccent: '#041910',
      rgb: [52, 199, 139],
    },
    light: {
      accent: '#0B7A53',
      hover: '#086343',
      ink: '#086243',
      soft: '#EBF7F2',
      border: '#BEE3D4',
      glow: '#16A06D',
      onAccent: '#FFFFFF',
      rgb: [11, 122, 83],
    },
  },
  {
    id: 'amber',
    label: 'Kehribar',
    swatch: '#D98245',
    dark: {
      accent: '#E08C4F',
      hover: '#EC9D64',
      ink: '#F3B07C',
      soft: '#2B1D12',
      border: '#573922',
      glow: '#F5B584',
      onAccent: '#1D0F04',
      rgb: [224, 140, 79],
    },
    light: {
      accent: '#B55D1E',
      hover: '#964B16',
      ink: '#9A4C15',
      soft: '#FDF2E9',
      border: '#F0CFAF',
      glow: '#D97B38',
      onAccent: '#FFFFFF',
      rgb: [181, 93, 30],
    },
  },
  {
    id: 'cyan',
    label: 'Turkuaz',
    swatch: '#46C2CF',
    dark: {
      accent: '#46C2CF',
      hover: '#5ED1DD',
      ink: '#78DCE6',
      soft: '#10262A',
      border: '#1F4C54',
      glow: '#7EE2EC',
      onAccent: '#04171A',
      rgb: [70, 194, 207],
    },
    light: {
      accent: '#0C7682',
      hover: '#095F69',
      ink: '#0A626C',
      soft: '#EAF7F9',
      border: '#B8E2E8',
      glow: '#179AA8',
      onAccent: '#FFFFFF',
      rgb: [12, 118, 130],
    },
  },
  {
    id: 'rose',
    label: 'Mercan',
    swatch: '#D85E6F',
    dark: {
      accent: '#E06879',
      hover: '#EC7E8E',
      ink: '#F396A4',
      soft: '#2B1418',
      border: '#572830',
      glow: '#F59CA9',
      onAccent: '#1F060A',
      rgb: [224, 104, 121],
    },
    light: {
      accent: '#B8364A',
      hover: '#982B3C',
      ink: '#9B2B3D',
      soft: '#FCEEF0',
      border: '#F0C0C7',
      glow: '#D85266',
      onAccent: '#FFFFFF',
      rgb: [184, 54, 74],
    },
  },
  {
    id: 'lavender',
    label: 'Lavanta',
    swatch: '#B49AF5',
    dark: {
      accent: '#B49AF5',
      hover: '#C4AFF8',
      ink: '#CFC0FA',
      soft: '#1F1830',
      border: '#3E3060',
      glow: '#D2C4FB',
      onAccent: '#130B24',
      rgb: [180, 154, 245],
    },
    light: {
      accent: '#6444B8',
      hover: '#513499',
      ink: '#54379E',
      soft: '#F2EEFC',
      border: '#D3C4F5',
      glow: '#8363D6',
      onAccent: '#FFFFFF',
      rgb: [100, 68, 184],
    },
  },
];

export function getAccentPalette(id: AccentId): AccentPalette {
  return ACCENT_PALETTES.find((p) => p.id === id) ?? ACCENT_PALETTES[0];
}
