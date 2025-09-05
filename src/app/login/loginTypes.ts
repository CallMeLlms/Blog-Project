export type LoginState = {
  message?: string;
  success?: boolean;
};

export const initialState: LoginState = { message: "" };