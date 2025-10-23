export interface iRegisterForm {
  username: string;
  email: string;
  password: string;
}

export interface iLoginForm {
  identifier: string; // 可以是 username 或 email
  password: string;
}
