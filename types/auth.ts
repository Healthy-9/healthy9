
export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface SendOtpPayload {
  email: string;
}

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: {
    id: string;
    name?: string;
    email?: string;
    mobile?: string;
  };
}

export interface RegisterPayload {
  name: string;
  email: string;
  mobile: string;
  password: string;
    confirmPassword: string;
}

