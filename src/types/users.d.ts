export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

export interface RegisterBody {
  name: string;
  email: string;
  password: string;
}

export interface GetUserParams {
  id: string;
}
