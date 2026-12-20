// auth/tokenStore.ts
let token: string | null = localStorage.getItem('accessToken'); // later: just `null`

export const tokenStore = {
  get: () => token,
  set: (t: string | null) => {
    token = t;

    if (t) {
      localStorage.setItem('accessToken', t);
    } else {
      localStorage.removeItem('accessToken');
    }
  },
};
