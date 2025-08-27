import { loginApi, fetchUsers, fetchUserDetail } from '../src/services/api';

global.fetch = jest.fn() as any;

describe('API service', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockReset();
  });

  it('loginApi should return token on successful login', async () => {
    const fakeToken = 'abcd1234';
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ token: fakeToken })
    });
    const token = await loginApi('test@example.com', 'password');
    expect(global.fetch).toHaveBeenCalledWith(
      'https://reqres.in/api/login',
      expect.objectContaining({ method: 'POST' })
    );
    expect(token).toBe(fakeToken);
  });

  it('loginApi should throw an error on failure', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: 'Missing password' })
    });
    await expect(loginApi('test@example.com', '')).rejects.toThrow('Missing password');
  });

  it('fetchUsers should return users list data', async () => {
    const fakeUsers = [
      { id: 1, email: 'george.bluth@reqres.in', first_name: 'George', last_name: 'Bluth', avatar: 'https://reqres.in/img/faces/1-image.jpg' }
    ];
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ page: 1, total_pages: 1, data: fakeUsers })
    });
    const result = await fetchUsers('token123', 1);
    expect(global.fetch).toHaveBeenCalledWith(
      'https://reqres.in/api/users?page=1',
      expect.any(Object)
    );
    expect(result.users).toEqual(fakeUsers);
    expect(result.page).toBe(1);
    expect(result.totalPages).toBe(1);
  });

  it('fetchUserDetail should return single user data', async () => {
    const fakeUser = { id: 1, email: 'george.bluth@reqres.in', first_name: 'George', last_name: 'Bluth', avatar: 'https://reqres.in/img/faces/1-image.jpg' };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: fakeUser })
    });
    const user = await fetchUserDetail('token123', 1);
    expect(global.fetch).toHaveBeenCalledWith(
      'https://reqres.in/api/users/1',
      expect.any(Object)
    );
    expect(user).toEqual(fakeUser);
  });
});
