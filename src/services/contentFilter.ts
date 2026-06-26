// Content Safety & Compliance Module

const BANNED_KEYWORDS = [
  'escort', 'paid', 'money', 'sex for cash', 'prostitute', 
  'hooker', 'call girl', 'rate', 'donation', 'tribute',
  'sugar daddy', 'sugar baby', 'financial', 'payment'
];

const WHATSAPP_PATTERN = /(?:\+91|0)?[6-9]\d{9}|whatsapp/i;

export class ContentFilter {
  static containsBannedKeyword(text: string): boolean {
    const lowerText = text.toLowerCase();
    return BANNED_KEYWORDS.some(keyword => lowerText.includes(keyword));
  }

  static containsPhoneNumber(text: string, messageCount: number): boolean {
    if (messageCount < 3) {
      return WHATSAPP_PATTERN.test(text);
    }
    return false;
  }

  static filterMessage(text: string, messageCount: number): { allowed: boolean; reason?: string } {
    if (this.containsBannedKeyword(text)) {
      return { allowed: false, reason: '🚫 Illegal content detected. Your account will be reviewed.' };
    }

    if (this.containsPhoneNumber(text, messageCount)) {
      return { allowed: false, reason: '⚠️ Please wait until you build trust before sharing contact info.' };
    }

    return { allowed: true };
  }
}
