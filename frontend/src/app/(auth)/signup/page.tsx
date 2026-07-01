"use client";

import { useState } from "react";
import { Button, Card, CardBody, CardHeader } from "@nextui-org/react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

interface FormInputProps {
  label: string;
  type?: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

interface SignupFormData {
  name: string;
  emailID: string;
  password: string;
  drivingLicenseID: string;
  token?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  type = "text",
  name,
  placeholder,
  required,
  value,
  onChange,
  error,
}) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-slate-300">
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
      required={required}
    />
    {error && <span className="text-xs text-red-400">{error}</span>}
  </div>
);

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [role, setRole] = useState<"user" | "admin">("user");
  const [formData, setFormData] = useState<SignupFormData>({
    name: "",
    emailID: "",
    password: "",
    drivingLicenseID: "",
    token: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

 const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsLoading(true);
  setError(null);

  try {
    const payload = {
      name: formData.name,
      emailID: formData.emailID,
      password: formData.password,
      drivingLicenseID: formData.drivingLicenseID,
      token: role === "admin" ? formData.token : null,
    };

    await axios.post("http://localhost:8080/auth/register", payload);
    router.push("/login");
  } catch (error: any) {
    setError(
      error.response?.data?.message || "Signup failed. Please try again."
    );
  } finally {
    setIsLoading(false);
  }
};

  return (
    <main className="min-h-screen bg-gradient-main flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <Card className="w-full max-w-md glass border border-white/10 relative">
        <CardHeader className="flex flex-col gap-2 pt-8 px-8">
          <div className="text-2xl font-extrabold tracking-tight mb-1">
            <span className="text-gradient">Ride</span>
            <span className="text-white">Ease</span>
          </div>
          <h1 className="text-2xl font-bold text-white text-center">Create an Account</h1>
          <p className="text-sm text-slate-400 text-center">
            Sign up to start using RideEase
          </p>
        </CardHeader>

        <CardBody className="px-8 py-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Role Selector */}
            <div className="flex rounded-xl overflow-hidden border border-white/10">
              <button
                type="button"
                onClick={() => setRole("user")}
                className={`flex-1 py-2.5 text-sm font-semibold transition-all ${
                  role === "user"
                    ? "bg-primary text-white"
                    : "bg-white/5 text-slate-400 hover:bg-white/10"
                }`}>
                Sign up as User
              </button>
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`flex-1 py-2.5 text-sm font-semibold transition-all ${
                  role === "admin"
                    ? "bg-primary text-white"
                    : "bg-white/5 text-slate-400 hover:bg-white/10"
                }`}>
                Sign up as Admin
              </button>
            </div>

            <FormInput
              name="name"
              label="Full Name"
              placeholder="John Doe"
              required
              value={formData.name}
              onChange={handleChange}
            />

            <FormInput
              name="emailID"
              label="Email"
              type="email"
              placeholder="john@example.com"
              required
              value={formData.emailID}
              onChange={handleChange}
            />

            <FormInput
              name="password"
              label="Password"
              type="password"
              placeholder="Create a password"
              required
              value={formData.password}
              onChange={handleChange}
            />

            <FormInput
              name="drivingLicenseID"
              label="Driver's License Number"
              placeholder="Enter your license number"
              required
              value={formData.drivingLicenseID}
              onChange={handleChange}
            />

            {role === "admin" && (
              <FormInput
                name="token"
                label="Admin Token"
                type="password"
                placeholder="Enter your admin token"
                required
                value={formData.token || ""}
                onChange={handleChange}
              />
            )}

            <Button
              type="submit"
              size="lg"
              isLoading={isLoading}
              className="w-full mt-2 bg-gradient-accent text-white font-bold shadow-lg shadow-primary/25"
              radius="full">
              Create Account
            </Button>

            <p className="text-center text-sm text-slate-400">
              Already have an account?{" "}
              <Link href="/login" className="text-accent hover:underline font-medium">
                Login
              </Link>
            </p>
          </form>
        </CardBody>
      </Card>
    </main>
  );
}
