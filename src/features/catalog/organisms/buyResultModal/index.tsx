import { useState } from 'react';

import { messages } from '@/assets/messages';
import { Button } from '@/features/shared/atoms/button';
import { Icon } from '@/features/shared/atoms/icons';
import { Modal } from '@/features/shared/atoms/modal';
import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';

import { CloseButton, CodeBox, CopyButton, CopyRow, Footer, Header, QrCodeImg, Wrapper } from './style';
import type { IBuyResultModal } from './types';

export const BuyResultModal = ({ isOpen, onClose, result }: IBuyResultModal) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const isPix = result.paymentType === 'pix';

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Wrapper>
        <Header>
          <Title size="2xl" isBold>
            {isPix ? messages.texts.pix : messages.texts.boleto}
          </Title>
          <CloseButton type="button" onClick={onClose} aria-label={messages.texts.cancel}>
            <Icon icon="x" color="neutral900" />
          </CloseButton>
        </Header>

        {isPix && (
          <>
            <QrCodeImg
              src={`data:image/png;base64,${result.pixQrCodeBase64}`}
              alt="QR Code PIX"
            />
            <CodeBox>
              <Text size="sm" isBold>
                {messages.texts.pixCopyPaste}
              </Text>
              <CopyRow>
                <Text size="sm">{result.pixQrCode}</Text>
                <CopyButton type="button" onClick={() => handleCopy(result.pixQrCode)}>
                  {copied ? messages.texts.copied : messages.texts.copy}
                </CopyButton>
              </CopyRow>
            </CodeBox>
          </>
        )}

        {!isPix && (
          <>
            <CodeBox>
              <Text size="sm" isBold>
                {messages.texts.boletoBarcode}
              </Text>
              <CopyRow>
                <Text size="sm">{result.boletoBarCode}</Text>
                <CopyButton type="button" onClick={() => handleCopy(result.boletoBarCode)}>
                  {copied ? messages.texts.copied : messages.texts.copy}
                </CopyButton>
              </CopyRow>
            </CodeBox>
            <a href={result.boletoUrl} target="_blank" rel="noreferrer">
              <Text size="sm">{messages.texts.boletoViewPdf}</Text>
            </a>
          </>
        )}

        <Footer>
          <Button type="button" onClick={onClose}>
            {messages.texts.cancel}
          </Button>
        </Footer>
      </Wrapper>
    </Modal>
  );
};
