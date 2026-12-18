import { messages } from '@/assets/messages';
import { getWhatsappMessageLink } from '@/utils/services/sendWhatsappMessage';

export const useHelpWhatsapp = () => {
  const { helpWhatsappMessage } = messages.texts;

  const fnViewPostageWhatsapp = () =>
    window.open(getWhatsappMessageLink(helpWhatsappMessage), '_blank');

  return { fnViewPostageWhatsapp };
};
