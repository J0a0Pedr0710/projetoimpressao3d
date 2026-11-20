import { act, renderHook } from '@testing-library/react';

import { useApp, useProfile } from '@/contexts';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';

import { useUpdateProfileImage } from '.';

vi.mock('@/contexts');
MockImport([useApp, useProfile]);

describe('useUpdateProfileImage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useApp, mockAppContext);
    MockValue(useProfile, { imgProfile: '', setProfileImg: vi.fn() });
  });

  it('should reject a file without image type', () => {
    const { result } = renderHook(() => useUpdateProfileImage());
    const event = {
      target: { files: [new File(['data'], 'file.txt', { type: 'text/plain' })] },
    } as unknown as React.ChangeEvent<HTMLInputElement>;

    act(() => result.current.updateProfileImage(event));

    expect(useApp().openAlert).toHaveBeenCalled();
  });
});
