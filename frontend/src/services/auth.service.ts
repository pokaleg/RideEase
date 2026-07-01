import api from "@/lib/axios";
import { AuthResponse, LoginRequest, SignupRequest } from "@/types/auth";

export const authService = {
  /**
   * Handles user login
   * @param data - Contains email and password
   * @returns AuthResponse containing user data and token
   *
   * Usage example:
   * const response = await authService.login({ email: 'user@example.com', password: '123456' });
   */

  async login(
    data: LoginRequest,
    role: "user" | "admin" = "user"
  ): Promise<AuthResponse> {
    try {
      const endpoint = role === "admin" ? "/admin/login" : "/user/login";

      const response = await api.post<AuthResponse>(endpoint, {
        email: data.email,
        password: data.password,
      });

      if (response.data.data.token) {
        localStorage.setItem("token", response.data.data.token);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Handles user signup
   * @param data - Contains user registration information
   * @returns AuthResponse containing user data and token
   *
   * Usage example:
   * const response = await authService.signup({
   *   email: 'user@example.com',
   *   password: '123456',
   *   firstName: 'John',
   *   // ... other user data
   * });
   */
  async signup(
    data: SignupRequest,
    role: "user" | "admin" = "user"
  ): Promise<AuthResponse> {
    try {
      const endpoint = role === "admin" ? "/admin/signup" : "/user/signup";

      const response = await api.post<AuthResponse>(endpoint, data);

      if (response.data.data.token) {
        localStorage.setItem("token", response.data.data.token);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Handles user logout
   * - Removes token from localStorage
   * - Redirects to login page
   *
   * Usage example:
   * authService.logout();
   */
  logout() {
    localStorage.removeItem("token");
    window.location.href = "/";
  },

  // logout() {
  //   console.log("Logout clicked");
  //   window.location.href = "/login";
  // },

  /**
   * Retrieves the authentication token
   * Used by axios interceptor to add token to API requests
   *
   * Usage example:
   * const token = authService.getToken();
   */
  getToken() {
    return localStorage.getItem("token");
  },

  /**
   * Checks if user is currently logged in
   * @returns boolean indicating if user has a token
   *
   * Usage example:
   * if (authService.isLoggedIn()) {
   *   // do something
   * }
   */
  isLoggedIn(): boolean {
    return !!this.getToken();
  },
};
