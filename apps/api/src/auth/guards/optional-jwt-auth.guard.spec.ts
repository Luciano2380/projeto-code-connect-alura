import { OptionalJwtAuthGuard } from './optional-jwt-auth.guard';

describe('OptionalJwtAuthGuard', () => {
  const guard = new OptionalJwtAuthGuard();

  it('returns the user when authentication succeeds', () => {
    const user = { id: 'user-1', email: 'ada@example.com' };
    expect(guard.handleRequest(null, user)).toBe(user);
  });

  it('returns undefined when there is no token, instead of throwing', () => {
    expect(guard.handleRequest(null, false)).toBeUndefined();
  });

  it('returns undefined when the token is invalid, instead of throwing', () => {
    expect(
      guard.handleRequest(new Error('jwt malformed'), false),
    ).toBeUndefined();
  });
});
