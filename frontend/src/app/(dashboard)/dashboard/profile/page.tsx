"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, Spinner } from "@nextui-org/react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { User, Mail, Shield, IdCard } from "lucide-react";

interface JwtPayload {
  sub: string;
  role: string;
}

interface UserProfile {
  name: string;
  emailID: string;
  role: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("Not logged in");
          return;
        }

        const decoded = jwtDecode<JwtPayload>(token);
        const emailID = decoded.sub;
        const role = decoded.role?.replace("ROLE_", "") || "customer";

        let name = emailID;
        try {
          const bookingsRes = await axios.get(
            "http://localhost:8080/api/v1/customer/bookings/",
            { headers: { Authorization: `Bearer ${token}` } }
          );
          const bookings = bookingsRes.data;
          if (Array.isArray(bookings) && bookings.length > 0 && bookings[0].customer?.name) {
            name = bookings[0].customer.name;
          }
        } catch {
          // name stays as email fallback
        }

        setProfile({ name, emailID, role });
      } catch {
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Spinner size="lg" color="primary" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-400 p-8">{error}</div>;
  }

  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((w) => w.charAt(0))
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "?";

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <Card className="glass border border-white/10">
          <CardBody className="p-8">
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-accent flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-primary/25">
                  {initials}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">My Profile</h1>
                  <p className="text-slate-400">Your personal information</p>
                </div>
              </div>

              <div className="grid gap-5">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                  <User className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 uppercase tracking-wider">Name</label>
                    <p className="text-white font-medium">{profile?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                  <Mail className="w-5 h-5 text-accent" />
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 uppercase tracking-wider">Email</label>
                    <p className="text-white font-medium">{profile?.emailID}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 uppercase tracking-wider">Role</label>
                    <p className="text-white font-medium capitalize">{profile?.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
