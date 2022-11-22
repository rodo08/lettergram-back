export interface Username {
  username: string;
}

export interface UserCredentials {
  username: string;
  password: string;
}

export interface RegisterData extends UserCredentials {
  username: string;
  password: string;
  email: string;
}
