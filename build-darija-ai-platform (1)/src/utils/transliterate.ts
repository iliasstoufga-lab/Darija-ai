// Latin Darija to Arabic script transliterator
// This is a rule-based conversion for common Darija patterns

const basicMappings: Record<string, string> = {
  // Single letters
  'a': 'ا',
  'b': 'ب',
  't': 'ت',
  'j': 'ج',
  'd': 'د',
  'r': 'ر',
  'z': 'ز',
  's': 'س',
  'f': 'ف',
  'q': 'ق',
  'k': 'ك',
  'l': 'ل',
  'm': 'م',
  'n': 'ن',
  'h': 'ه',
  'w': 'و',
  'y': 'ي',
  'i': 'ي',
  'u': 'و',
  'o': 'و',
  'e': 'ي',
  'p': 'ب',
  'v': 'ف',
  'g': 'ڭ',
  
  // Special Darija characters with numbers
  '3': 'ع',
  '7': 'ح',
  '9': 'ق',
  '2': 'ء',
  '5': 'خ',
  '8': 'غ',
  
  // Common digraphs
  'sh': 'ش',
  'ch': 'ش',
  'th': 'ث',
  'kh': 'خ',
  'dh': 'ذ',
  'gh': 'غ',
  'ph': 'ف',
  
  // Common trigraphs
  'tch': 'تش',
  'dch': 'دج',
};

// Common word mappings for better accuracy
const wordMappings: Record<string, string> = {
  // Greetings
  'salam': 'سلام',
  'labas': 'لاباس',
  'kifash': 'كيفاش',
  'shukran': 'شكراً',
  'bslama': 'بسلامة',
  'mrhba': 'مرحبا',
  'ahlan': 'أهلاً',
  'wakha': 'واخا',
  'inshallah': 'إن شاء الله',
  'mashallah': 'ما شاء الله',
  'lhamdullah': 'الحمد لله',
  'hamdullah': 'الحمد لله',
  'tbarkallah': 'تبارك الله',
  
  // Pronouns
  'ana': 'أنا',
  'nta': 'نتا',
  'nti': 'نتي',
  'huwa': 'هو',
  'hiya': 'هي',
  'hna': 'حنا',
  'ntuma': 'نتوما',
  'huma': 'هما',
  
  // Common verbs
  'bghit': 'بغيت',
  'mshit': 'مشيت',
  'klit': 'كليت',
  'sheft': 'شفت',
  'sme3t': 'سمعت',
  'gelt': 'گلت',
  'dert': 'درت',
  'kan': 'كان',
  'kayn': 'كاين',
  'kaydir': 'كيدير',
  'katdir': 'كتدير',
  'kandir': 'كندير',
  
  // Questions
  'chno': 'شنو',
  'shkun': 'شكون',
  'fash': 'فاش',
  'fin': 'فين',
  'mnin': 'منين',
  '3lash': 'علاش',
  'ch7al': 'شحال',
  
  // Common words
  'khouya': 'خويا',
  'khti': 'ختي',
  'sahbi': 'صاحبي',
  'dar': 'دار',
  'suq': 'سوق',
  'mdina': 'مدينة',
  'blad': 'بلاد',
  'mghrib': 'مغرب',
  'atay': 'أتاي',
  'lma': 'الما',
  'khobz': 'خبز',
  'makla': 'ماكلة',
  'flous': 'فلوس',
  'khdma': 'خدمة',
  'mzyan': 'مزيان',
  'zwin': 'زوين',
  'zwina': 'زوينة',
  'bzzaf': 'بزاف',
  'shwiya': 'شوية',
  'daba': 'دابا',
  'ghdda': 'غدا',
  'lyoum': 'اليوم',
  'lbar7': 'البارح',
  'walo': 'والو',
  'kolshi': 'كلشي',
  'hadi': 'هادي',
  'hada': 'هادا',
  'hadak': 'هاداك',
  'hadik': 'هاديك',
  
  // Food
  'tajin': 'طاجين',
  'kuskus': 'كسكس',
  'harira': 'حريرة',
  'msemmen': 'مسمن',
  'baghrir': 'بغرير',
  'pastilla': 'بسطيلة',
  'tmar': 'تمر',
  
  // Places
  'casa': 'كازا',
  'casablanca': 'الدار البيضاء',
  'rabat': 'الرباط',
  'marrakech': 'مراكش',
  'fes': 'فاس',
  'tanger': 'طنجة',
  'agadir': 'أكادير',
  'oujda': 'وجدة',
  
  // Time
  'sbah': 'صباح',
  'msa': 'مسا',
  'lil': 'ليل',
  'nhar': 'نهار',
  
  // Numbers
  'wa7d': 'واحد',
  'juj': 'جوج',
  'tlata': 'تلاتة',
  'rb3a': 'ربعة',
  'khmsa': 'خمسة',
  'stta': 'ستة',
  'sb3a': 'سبعة',
  'tmnya': 'ثمانية',
  'ts3ud': 'تسعود',
  '3chra': 'عشرة',
};

// Transliterate a single word
function transliterateWord(word: string): string {
  const lower = word.toLowerCase();
  
  // Check word mappings first
  if (wordMappings[lower]) {
    return wordMappings[lower];
  }
  
  // Character-by-character transliteration
  let result = '';
  let i = 0;
  
  while (i < lower.length) {
    // Try trigraphs first
    if (i + 2 < lower.length) {
      const tri = lower.substring(i, i + 3);
      if (basicMappings[tri]) {
        result += basicMappings[tri];
        i += 3;
        continue;
      }
    }
    
    // Try digraphs
    if (i + 1 < lower.length) {
      const di = lower.substring(i, i + 2);
      if (basicMappings[di]) {
        result += basicMappings[di];
        i += 2;
        continue;
      }
    }
    
    // Single character
    const char = lower[i];
    if (basicMappings[char]) {
      result += basicMappings[char];
    } else if (char.match(/[0-9]/)) {
      // Keep numbers as-is if not special
      result += char;
    } else if (char === ' ') {
      result += ' ';
    } else if (char.match(/[.,!?;:'"()-]/)) {
      // Keep punctuation
      result += char;
    }
    // Skip unknown characters
    
    i++;
  }
  
  return result;
}

// Main transliteration function
export function latinToArabic(text: string): string {
  // Split by spaces and punctuation while keeping delimiters
  const tokens = text.split(/(\s+|[.,!?;:'"()-]+)/);
  
  return tokens.map(token => {
    if (token.match(/^\s+$/) || token.match(/^[.,!?;:'"()-]+$/)) {
      return token;
    }
    return transliterateWord(token);
  }).join('');
}

// Check if text is already Arabic
export function isArabicScript(text: string): boolean {
  // Arabic Unicode range: \u0600-\u06FF
  return /[\u0600-\u06FF]/.test(text);
}

// Smart conversion: only convert if Latin
export function smartConvert(text: string): string {
  if (isArabicScript(text)) {
    return text; // Already Arabic
  }
  return latinToArabic(text);
}
