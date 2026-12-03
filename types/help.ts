export type HelpLink = { label: string; href: string };
export type HelpTopic = {
  id: string;
  title: string;
  keywords: string[];
  en: string;
  bn: string;
  links: HelpLink[];
};
export type HelpReply = { text: string; links: HelpLink[]; topic: string | null };
export type HelpMessage = HelpReply & { id: number; role: 'user' | 'assistant' };
