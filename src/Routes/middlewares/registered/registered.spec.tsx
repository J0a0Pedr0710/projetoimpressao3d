import { render, screen } from '@testing-library/react';
import { Navigate } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { useAuth } from '@/contexts';
import { MockImport, MockValue } from '@/test/common/importMock';

import { RegisteredMiddlewares } from '.';

vi.mock('react-router-dom');
vi.mock('@/contexts');

MockImport([useAuth]);

describe('RegisteredMiddlewares', () => {
  it('renders children when user and token are present', () => {
    MockValue(useAuth, { token: 'valid-token', user: { userId: '1' } });
    vi.mocked(Navigate).mockReturnValue(null);

    render(
      <RegisteredMiddlewares>
        <span>protected content</span>
      </RegisteredMiddlewares>,
    );

    expect(screen.getByText('protected content')).toBeDefined();
  });

  it('redirects to / when token is missing', () => {
    MockValue(useAuth, { token: undefined, user: { userId: '1' } });
    vi.mocked(Navigate).mockReturnValue(null);

    render(
      <RegisteredMiddlewares>
        <span>protected content</span>
      </RegisteredMiddlewares>,
    );

    expect(vi.mocked(Navigate).mock.lastCall?.[0]).toEqual({ to: '/', replace: true });
    expect(screen.queryByText('protected content')).toBeNull();
  });

  it('redirects to / when user is missing', () => {
    MockValue(useAuth, { token: 'valid-token', user: null });
    vi.mocked(Navigate).mockReturnValue(null);

    render(
      <RegisteredMiddlewares>
        <span>protected content</span>
      </RegisteredMiddlewares>,
    );

    expect(vi.mocked(Navigate).mock.lastCall?.[0]).toEqual({ to: '/', replace: true });
    expect(screen.queryByText('protected content')).toBeNull();
  });
});
