import { postData } from "@/services";
import { LoginResponse } from "@/types/auth";

export const loginFn = ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  return postData<LoginResponse>("/auth", { email, password }, false);
};

export const forgotPasswordFn = ({ email }: { email: string }) => {
  return postData("/auth/forgot-password", { email }, false);
};

export const resetPasswordFn = ({
  otp,
  email,
  password,
}: {
  otp: string;
  email: string;
  password: string;
}) => {
  return postData<LoginResponse>(
    "/reset-password",
    { email, password, otp },
    false
  );
};
