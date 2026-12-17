
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  SendOtpPayload,
  VerifyOtpPayload,
} from "@/types/auth";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "/api";

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || "Something went wrong. Please try again."
    );
  }

  return data as T;
}

export const authService = {
  login(payload: LoginPayload) {
    return apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  sendEmailOtp(payload: SendOtpPayload) {
    return apiRequest<AuthResponse>("/auth/email-otp/send", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  verifyEmailOtp(payload: VerifyOtpPayload) {
    return apiRequest<AuthResponse>("/auth/email-otp/verify", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  startGoogleLogin() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  },
  
  
  
  
  async register(payload: RegisterPayload): Promise<AuthResponse> {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
          method: "POST",
          credentials: "include",
          headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });
        
        const data = await response.json().catch(() => ({}));
        
        if (!response.ok) {
            throw new Error(data.message || "Registration failed.");
        }
        
        return data;
    },


async forgotPassword(payload: { email: string }) {
  const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Unable to process your request.");
  }

  return data;
},

    
};