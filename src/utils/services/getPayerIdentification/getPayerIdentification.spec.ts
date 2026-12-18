import { ETypeDocuments } from '@/types/enum';

import { getPayerIdentification } from '.';

describe('getPayerIdentification', () => {
  it('prefers the CPF and strips formatting', () => {
    expect(
      getPayerIdentification({
        documents: [
          { typeDocument: ETypeDocuments.CNPJ, valueDocument: '12.345.678/0001-95' },
          { typeDocument: ETypeDocuments.CPF, valueDocument: '123.456.789-09' },
        ],
      }),
    ).toEqual({ type: 'CPF', number: '12345678909' });
  });

  it('returns null without a document', () => {
    expect(getPayerIdentification({ documents: [] })).toBeNull();
    expect(getPayerIdentification(null)).toBeNull();
  });
});
