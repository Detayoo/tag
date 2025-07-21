export type LoginDetailsType = {
  id: string;
  email: string;
  role: string;
  isVerified: boolean;
  name: string;
  sectorId: string | null;
  deletedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type LoginResponseType = {
  status: boolean;
  data: {
    token: string;
    refreshToken: string;
    user: LoginDetailsType;
  };
};

export type UserSessionDetailsType = {
  token: string;
  refreshToken: string;
  user: LoginDetailsType;
};

export type RefreshTokenResponseType = {
  status: boolean;
  data: {
    token: string;
    refreshToken: string;
  };
};

export type LoginResponse = {
  status: true;
  data: {
    token: string;
    user: LoggedInUser;
  };
};

export type LoggedInUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  isVerified: boolean;
  sectorId: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
};
