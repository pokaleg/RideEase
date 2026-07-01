// export interface User {
//   id: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   role: "user" | "admin";
//   // age: number;
//   licenseNumber: string;
// }

export interface LoginRequest {
  email: string;
  password: string;
}
export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    admin?: {
      // This exists only for admin login
      name: string;
      email: string;
    };
    user?: {
      _id: string;
      name: string;
      email: string;
      role: "user" | "admin"; // Make this a union type
    };
  };
}

export interface SignupRequest {
  name: string;
  emailID: string;
  password: string;
  drivingLicenseID?: string; // Optional since it's only for users
  token?: string; // Optional since it's only for admins
  // role: "user" | "admin"; // Add role to match your form data
}
