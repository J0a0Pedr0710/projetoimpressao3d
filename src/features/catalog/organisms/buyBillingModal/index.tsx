import { messages } from '@/assets/messages';
import { BillingAddress } from '@/features/profile/organisms/billingAddress';
import { Button } from '@/features/shared/atoms/button';
import { Icon } from '@/features/shared/atoms/icons';
import { Modal } from '@/features/shared/atoms/modal';
import { Title } from '@/features/shared/atoms/title';
import { GridContainer } from '@/features/shared/molecules/gridContainer';

import { CloseButton, Footer, Header, Wrapper } from './style';
import type { IBuyBillingModal } from './types';

export const BuyBillingModal = ({
  isOpen,
  onClose,
  onSubmit,
  control,
  errors,
  disableFields,
}: IBuyBillingModal) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <Wrapper>
      <Header>
        <Title size="2xl" isBold>
          {messages.titles.billingAddress}
        </Title>
        <CloseButton type="button" onClick={onClose} aria-label={messages.texts.cancel}>
          <Icon icon="x" color="neutral900" />
        </CloseButton>
      </Header>

      <form onSubmit={onSubmit}>
        <GridContainer size={12} spacing={{ base: 2, sm: 4 }}>
          <BillingAddress control={control} errors={errors} disableFields={disableFields} />
        </GridContainer>
        <Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            {messages.texts.cancel}
          </Button>
          <Button type="submit">Continuar para pagamento</Button>
        </Footer>
      </form>
    </Wrapper>
  </Modal>
);
