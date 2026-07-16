// Canonical tag map. The raw data uses spelling variants for the same concept
// (एवं vs और, brand abbreviations, year-suffixed duplicates). Each raw tag maps to a
// canonical { label, slug } so tag pages don't fragment. Tags absent here fall back to a
// slugified transliteration, but every tag in the dataset is covered explicitly below.
export const TAG_MAP = {
  // fashion core
  'फ़ैशन': { label: 'फ़ैशन', slug: 'fashion' },
  'कूचर': { label: 'कूचर', slug: 'couture' },
  'कूचर 2027': { label: 'कूचर', slug: 'couture' },
  'रनवे': { label: 'रनवे', slug: 'runway' },
  'एक्सेसरीज़': { label: 'एक्सेसरीज़', slug: 'accessories' },
  'फ़ैशन इलस्ट्रेशन': { label: 'फ़ैशन इलस्ट्रेशन', slug: 'fashion-illustration' },
  'सौंदर्य': { label: 'सौंदर्य', slug: 'beauty' },
  'इत्र': { label: 'इत्र', slug: 'perfume' },

  // culture / arts
  'कला': { label: 'कला', slug: 'art' },
  'संस्कृति': { label: 'संस्कृति', slug: 'culture' },
  'वास्तुकला और डिज़ाइन': { label: 'वास्तुकला और डिज़ाइन', slug: 'architecture-design' },
  'वास्तुकला एवं डिज़ाइन': { label: 'वास्तुकला और डिज़ाइन', slug: 'architecture-design' },
  'मनोरंजन और प्रदर्शन': { label: 'मनोरंजन और प्रदर्शन', slug: 'entertainment-performance' },
  'मनोरंजन एवं प्रस्तुति': { label: 'मनोरंजन और प्रदर्शन', slug: 'entertainment-performance' },
  'रंगमंच और नृत्य': { label: 'रंगमंच और नृत्य', slug: 'theatre-dance' },
  'संगीत': { label: 'संगीत', slug: 'music' },

  // media
  'फ़ोटोग्राफ़ी': { label: 'फ़ोटोग्राफ़ी', slug: 'photography' },
  'फ़िल्म और फ़ोटोग्राफ़ी': { label: 'फ़िल्म और फ़ोटोग्राफ़ी', slug: 'film-photography' },
  'फ़िल्म एवं फ़ोटोग्राफ़ी': { label: 'फ़िल्म और फ़ोटोग्राफ़ी', slug: 'film-photography' },
  'प्रकाशन': { label: 'प्रकाशन', slug: 'publishing' },

  // lifestyle / business / education
  'लाइफ़स्टाइल और यात्रा': { label: 'लाइफ़स्टाइल और यात्रा', slug: 'lifestyle-travel' },
  'जीवनशैली एवं यात्रा': { label: 'लाइफ़स्टाइल और यात्रा', slug: 'lifestyle-travel' },
  'रिटेल': { label: 'रिटेल', slug: 'retail' },
  'व्यवसाय': { label: 'व्यवसाय', slug: 'business' },
  'शिक्षा': { label: 'शिक्षा', slug: 'education' },
  'ग्रेजुएशन शो': { label: 'ग्रेजुएशन शो', slug: 'graduation-shows' },
  'विविध': { label: 'विविध', slug: 'miscellaneous' },

  // brand / platform tags — de-duplicated (rvdk == Ronald van der Kemp)
  'Ronald van der Kemp': { label: 'Ronald van der Kemp', slug: 'ronald-van-der-kemp' },
  'rvdk': { label: 'Ronald van der Kemp', slug: 'ronald-van-der-kemp' },
  'Instagram': { label: 'Instagram', slug: 'instagram' },
  'Tweet': { label: 'Tweet', slug: 'tweet' },
};
