export type UserType = {
  name: string;
  email: string;
};

export type AuthType = {
  user: UserType | null;
  token: string | null;
  isAuthenticated: boolean | null;
  loading: boolean | null;
  error: string | null;
};
