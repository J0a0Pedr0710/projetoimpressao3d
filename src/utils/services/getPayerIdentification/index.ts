import type { IProfile } from 'models';

export const getPayerIdentification = (profile: Pick<IProfile, 'documents'> | null | undefined) => {
  const documents = profile?.documents ?? [];
  const document =
    documents.find((doc) => doc.typeDocument === 'CPF' && doc.valueDocument) ??
    documents.find((doc) => doc.typeDocument === 'CNPJ' && doc.valueDocument);
  const number = (document?.valueDocument ?? '').replace(/\D/g, '');
  if (!document?.typeDocument || !number) return null;
  return { type: document.typeDocument as string, number };
};
