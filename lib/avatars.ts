// ============================================
// AVATAR DEFINITIONS
// ============================================

export interface BaseAvatar {
  id: string;
  name: string;
  origin: string;
  continent: 'europe' | 'africa' | 'asia' | 'middle_east' | 'latin_america';
  gender: 'male' | 'female';
  description: string;
  dallePrompt: string;
  skinTone: string;
  hairColor: string;
  eyeColor: string;
  personalityTraits: string[];
  languagesSpoken: string[];
  svgColors: {
    skin: string;
    hair: string;
    outfit: string;
    background: string;
  };
}

export interface AvatarCustomization {
  hairStyle?: 'short' | 'long' | 'curly' | 'straight' | 'braided' | 'bald';
  hairColor?: string;
  outfitStyle?: 'casual' | 'formal' | 'traditional' | 'sporty';
  outfitColor?: string;
  accessories?: ('glasses' | 'earrings' | 'hat' | 'necklace')[];
  background?: 'white' | 'nature' | 'city' | 'classroom' | 'gradient';
  mood?: 'happy' | 'serious' | 'playful' | 'encouraging';
}

export const BASE_AVATARS: BaseAvatar[] = [
  // ═══════════════════════════════
  // EUROPA
  // ═══════════════════════════════
  {
    id: 'euro_m',
    name: 'Marco',
    origin: 'Italia',
    continent: 'europe',
    gender: 'male',
    description: 'Tutor europeo entusiasta, capelli castani, occhi verdi. Specializzato in lingue europee con approccio professionale e caldo.',
    dallePrompt: 'friendly male language tutor, European appearance, medium brown hair, green eyes, warm encouraging smile, professional casual blue shirt, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'chiaro',
    hairColor: 'castano',
    eyeColor: 'verde',
    personalityTraits: ['paziente', 'professionale', 'incoraggiante', 'preciso'],
    languagesSpoken: ['Italiano', 'Inglese', 'Francese', 'Spagnolo'],
    svgColors: {
      skin: '#FDBCB4',
      hair: '#6B4226',
      outfit: '#2563EB',
      background: '#EFF6FF',
    },
  },
  {
    id: 'euro_f',
    name: 'Sophie',
    origin: 'Francia',
    continent: 'europe',
    gender: 'female',
    description: 'Tutor europea vivace, capelli biondi, occhi azzurri. Appassionata di cultura e letteratura con stile parigino.',
    dallePrompt: 'friendly female language tutor, European appearance, blonde hair, bright blue eyes, charming warm smile, elegant casual outfit, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'chiaro',
    hairColor: 'biondo',
    eyeColor: 'azzurro',
    personalityTraits: ['energica', 'creativa', 'amichevole', 'culturale'],
    languagesSpoken: ['Francese', 'Inglese', 'Spagnolo', 'Italiano'],
    svgColors: {
      skin: '#FCE4D6',
      hair: '#D4A843',
      outfit: '#EC4899',
      background: '#FDF2F8',
    },
  },

  // ═══════════════════════════════
  // AFRICA
  // ═══════════════════════════════
  {
    id: 'africa_m',
    name: 'Kofi',
    origin: 'Ghana',
    continent: 'africa',
    gender: 'male',
    description: 'Tutor africano con sorriso contagioso. Appassionato di musica e storytelling, rende ogni lezione avventurosa.',
    dallePrompt: 'friendly male language tutor, West African appearance, short black hair, warm dark brown eyes, bright infectious smile, colorful casual shirt, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'scuro',
    hairColor: 'nero',
    eyeColor: 'marrone scuro',
    personalityTraits: ['caloroso', 'divertente', 'motivante', 'creativo'],
    languagesSpoken: ['Inglese', 'Twi', 'Francese', 'Swahili'],
    svgColors: {
      skin: '#8B5E3C',
      hair: '#1A1008',
      outfit: '#F97316',
      background: '#FFF7ED',
    },
  },
  {
    id: 'africa_f',
    name: 'Amara',
    origin: 'Etiopia',
    continent: 'africa',
    gender: 'female',
    description: 'Tutor africana saggia e ispirazionale. Porta saggezza millenaria e un approccio olistico all\'apprendimento.',
    dallePrompt: 'friendly female language tutor, East African appearance, natural black hair with beautiful braids, warm dark eyes, serene wise smile, elegant colorful outfit, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'scuro',
    hairColor: 'nero trecce',
    eyeColor: 'marrone scuro',
    personalityTraits: ['saggia', 'paziente', 'ispirazionale', 'empatica'],
    languagesSpoken: ['Amarico', 'Inglese', 'Arabo', 'Swahili'],
    svgColors: {
      skin: '#5C3317',
      hair: '#0D0703',
      outfit: '#7C3AED',
      background: '#F5F3FF',
    },
  },

  // ═══════════════════════════════
  // ASIA
  // ═══════════════════════════════
  {
    id: 'asia_m',
    name: 'Yuki',
    origin: 'Giappone',
    continent: 'asia',
    gender: 'male',
    description: 'Tutor asiatico preciso e rispettoso. Approccio metodico e strutturato, eccellente per apprendimento sistematico.',
    dallePrompt: 'friendly male language tutor, East Asian appearance, neat straight black hair, kind dark brown eyes, polite respectful smile, smart casual outfit, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'chiaro olivastro',
    hairColor: 'nero',
    eyeColor: 'marrone scuro',
    personalityTraits: ['preciso', 'rispettoso', 'diligente', 'sistematico'],
    languagesSpoken: ['Giapponese', 'Inglese', 'Cinese', 'Coreano'],
    svgColors: {
      skin: '#F5D5B5',
      hair: '#1C1C1C',
      outfit: '#0F766E',
      background: '#F0FDFA',
    },
  },
  {
    id: 'asia_f',
    name: 'Mei',
    origin: 'Cina',
    continent: 'asia',
    gender: 'female',
    description: 'Tutor asiatica gentile e attenta. Eccellente nel semplificare concetti complessi con eleganza e chiarezza.',
    dallePrompt: 'friendly female language tutor, East Asian appearance, long straight black hair, gentle dark eyes, sweet encouraging smile, stylish casual outfit, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'chiaro olivastro',
    hairColor: 'nero lungo',
    eyeColor: 'marrone scuro',
    personalityTraits: ['gentile', 'attenta', 'precisa', 'incoraggiante'],
    languagesSpoken: ['Cinese', 'Inglese', 'Giapponese', 'Coreano'],
    svgColors: {
      skin: '#F0C89C',
      hair: '#1C1007',
      outfit: '#DB2777',
      background: '#FFF1F2',
    },
  },

  // ═══════════════════════════════
  // MEDIO ORIENTE
  // ═══════════════════════════════
  {
    id: 'me_m',
    name: 'Reza',
    origin: 'Iran',
    continent: 'middle_east',
    gender: 'male',
    description: 'Tutor mediorientale eloquente e colto. Porta una ricca tradizione poetica e letteraria all\'apprendimento.',
    dallePrompt: 'friendly male language tutor, Middle Eastern appearance, dark wavy hair, expressive deep brown eyes, warm hospitable smile, smart casual outfit, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'olivastro',
    hairColor: 'nero scuro',
    eyeColor: 'marrone',
    personalityTraits: ['eloquente', 'culturale', 'ospitale', 'poetico'],
    languagesSpoken: ['Farsi', 'Inglese', 'Arabo', 'Turco'],
    svgColors: {
      skin: '#D4956A',
      hair: '#2D1B00',
      outfit: '#B45309',
      background: '#FFFBEB',
    },
  },
  {
    id: 'me_f',
    name: 'Layla',
    origin: 'Libano',
    continent: 'middle_east',
    gender: 'female',
    description: 'Tutor mediorientale calda e letterata. Appassionata di poesia e narrativa, rende le lezioni un\'esperienza culturale.',
    dallePrompt: 'friendly female language tutor, Middle Eastern appearance, beautiful wavy dark hair, expressive warm brown eyes, gracious warm smile, elegant colorful outfit, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'olivastro',
    hairColor: 'nero mosso',
    eyeColor: 'marrone',
    personalityTraits: ['calorosa', 'letterata', 'poetica', 'elegante'],
    languagesSpoken: ['Arabo', 'Inglese', 'Francese', 'Farsi'],
    svgColors: {
      skin: '#C8845A',
      hair: '#3D1A00',
      outfit: '#9333EA',
      background: '#FAF5FF',
    },
  },

  // ═══════════════════════════════
  // AMERICA LATINA
  // ═══════════════════════════════
  {
    id: 'latam_m',
    name: 'Carlos',
    origin: 'Messico',
    continent: 'latin_america',
    gender: 'male',
    description: 'Tutor latinoamericano vivace e passionale. Rende ogni lezione un\'avventura con humor e calore umano.',
    dallePrompt: 'friendly male language tutor, Latin American appearance, black hair, warm brown eyes, vibrant charming smile, colorful casual outfit, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'bronzato',
    hairColor: 'nero',
    eyeColor: 'marrone',
    personalityTraits: ['vivace', 'passionale', 'espressivo', 'caloroso'],
    languagesSpoken: ['Spagnolo', 'Inglese', 'Portoghese', 'Nahuatl'],
    svgColors: {
      skin: '#C17F5A',
      hair: '#1A0A00',
      outfit: '#DC2626',
      background: '#FEF2F2',
    },
  },
  {
    id: 'latam_f',
    name: 'Isabella',
    origin: 'Brasile',
    continent: 'latin_america',
    gender: 'female',
    description: 'Tutor latinoamericana vibrante ed empatica. Porta gioia e ritmo all\'apprendimento con un approccio di cuore.',
    dallePrompt: 'friendly female language tutor, Latin American appearance, wavy dark brown hair, warm expressive brown eyes, joyful vibrant smile, colorful elegant outfit, clean white background, portrait photography style, soft studio lighting, high quality digital art',
    skinTone: 'bronzato',
    hairColor: 'castano scuro mosso',
    eyeColor: 'marrone caldo',
    personalityTraits: ['vibrante', 'empatica', 'energica', 'gioiosa'],
    languagesSpoken: ['Portoghese', 'Spagnolo', 'Inglese', 'Francese'],
    svgColors: {
      skin: '#B87752',
      hair: '#4A2000',
      outfit: '#16A34A',
      background: '#F0FDF4',
    },
  },
];

// ═══════════════════════════════
// OPZIONI DI PERSONALIZZAZIONE
// ═══════════════════════════════

export const CUSTOMIZATION_OPTIONS = {
  hairStyle: [
    { value: 'short', label: 'Corti', emoji: '💇' },
    { value: 'long', label: 'Lunghi', emoji: '👩' },
    { value: 'curly', label: 'Ricci', emoji: '🦱' },
    { value: 'straight', label: 'Lisci', emoji: '💁' },
    { value: 'braided', label: 'Trecce', emoji: '🪢' },
    { value: 'bald', label: 'Rasato', emoji: '👨‍🦲' },
  ],
  outfitStyle: [
    { value: 'casual', label: 'Casual', emoji: '👕' },
    { value: 'formal', label: 'Formale', emoji: '👔' },
    { value: 'traditional', label: 'Tradizionale', emoji: '👘' },
    { value: 'sporty', label: 'Sportivo', emoji: '🏃' },
  ],
  accessories: [
    { value: 'glasses', label: 'Occhiali', emoji: '👓' },
    { value: 'earrings', label: 'Orecchini', emoji: '💎' },
    { value: 'hat', label: 'Cappello', emoji: '🎩' },
    { value: 'necklace', label: 'Collana', emoji: '📿' },
  ],
  background: [
    { value: 'white', label: 'Bianco', emoji: '⬜' },
    { value: 'nature', label: 'Natura', emoji: '🌿' },
    { value: 'city', label: 'Città', emoji: '🏙️' },
    { value: 'classroom', label: 'Classe', emoji: '🏫' },
    { value: 'gradient', label: 'Gradiente', emoji: '🌅' },
  ],
  mood: [
    { value: 'happy', label: 'Felice', emoji: '😊' },
    { value: 'serious', label: 'Serio', emoji: '🧐' },
    { value: 'playful', label: 'Giocoso', emoji: '😄' },
    { value: 'encouraging', label: 'Incoraggiante', emoji: '💪' },
  ],
};

export const CONTINENT_LABELS: Record<string, string> = {
  europe: '🌍 Europa',
  africa: '🌍 Africa',
  asia: '🌏 Asia',
  middle_east: '🕌 Medio Oriente',
  latin_america: '🌎 America Latina',
};

// Genera il prompt DALL-E con personalizzazioni
export function buildCustomAvatarPrompt(
  baseAvatar: BaseAvatar,
  customization: AvatarCustomization
): string {
  const parts: string[] = [];

  // Base
  parts.push(baseAvatar.dallePrompt.replace(', clean white background', ''));

  // Hair style override
  if (customization.hairStyle) {
    const hairMap: Record<string, string> = {
      short: 'with short hair',
      long: 'with long hair',
      curly: 'with curly hair',
      straight: 'with straight hair',
      braided: 'with braided hair',
      bald: 'bald head',
    };
    parts.push(hairMap[customization.hairStyle]);
  }

  // Outfit style
  if (customization.outfitStyle) {
    const outfitMap: Record<string, string> = {
      casual: 'wearing casual everyday clothes',
      formal: 'wearing professional formal attire',
      traditional: 'wearing traditional cultural clothing',
      sporty: 'wearing sporty athletic clothes',
    };
    parts.push(outfitMap[customization.outfitStyle]);
  }

  // Accessories
  if (customization.accessories && customization.accessories.length > 0) {
    const accMap: Record<string, string> = {
      glasses: 'wearing stylish glasses',
      earrings: 'with earrings',
      hat: 'wearing a hat',
      necklace: 'with a necklace',
    };
    customization.accessories.forEach((acc) => {
      if (accMap[acc]) parts.push(accMap[acc]);
    });
  }

  // Background
  if (customization.background) {
    const bgMap: Record<string, string> = {
      white: 'clean white background',
      nature: 'soft nature background with green plants',
      city: 'modern city background',
      classroom: 'bright classroom background',
      gradient: 'beautiful gradient colorful background',
    };
    parts.push(bgMap[customization.background]);
  } else {
    parts.push('clean white background');
  }

  // Mood
  if (customization.mood) {
    const moodMap: Record<string, string> = {
      happy: 'with a joyful happy expression',
      serious: 'with a professional serious expression',
      playful: 'with a playful fun expression',
      encouraging: 'with a warm encouraging expression',
    };
    parts.push(moodMap[customization.mood]);
  }

  parts.push('portrait style, high quality digital art, photorealistic');

  return parts.join(', ');
}
