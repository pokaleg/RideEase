"use client";

import { useState, useRef } from "react";
import { Button, Card, CardBody, CardHeader } from "@nextui-org/react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { ImagePlus, X } from "lucide-react";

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

interface VehicleFormData {
  vehicleType: string;
  vehicleNumber: string;
  vehicleAvailability: boolean;
  vehicleCapacity: number;
  rentalPrice: number;
  location: string;
  imageUrl: string;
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

export default function AddVehiclePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState<VehicleFormData>({
    vehicleType: "",
    vehicleNumber: "",
    vehicleAvailability: true,
    vehicleCapacity: 0,
    rentalPrice: 0,
    location: "",
    imageUrl: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview immediately
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    // Upload to backend
    setIsUploading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const data = new FormData();
      data.append("file", file);
      const response = await axios.post(
        "http://localhost:8080/api/v1/admin/vehicles/upload",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setFormData((prev) => ({ ...prev, imageUrl: response.data.url }));
    } catch (err: any) {
      setError("Image upload failed. Please try again.");
      setImagePreview(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setFormData((prev) => ({ ...prev, imageUrl: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      await axios.post(
        "http://localhost:8080/api/v1/admin/vehicles/add",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      router.push("/admin/dashboard/vehicles");
    } catch (error: any) {
      setError(
        error.response?.data?.message || "Failed to add vehicle. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex items-center justify-center p-4">
      <Card className="w-full max-w-md glass border border-white/10">
        <CardHeader className="flex flex-col gap-1 pt-8 px-8">
          <h1 className="text-2xl font-bold text-white text-center">Add New Vehicle</h1>
          <p className="text-sm text-slate-400 text-center">Enter vehicle details below</p>
        </CardHeader>

        <CardBody className="px-8 py-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl text-sm">
                {error}
              </div>
            )}

            <FormInput
              name="vehicleType"
              label="Vehicle Type"
              placeholder="Enter vehicle type (e.g., Truck, Van)"
              required
              value={formData.vehicleType}
              onChange={handleChange}
            />

            <FormInput
              name="vehicleNumber"
              label="Vehicle Number"
              placeholder="Enter vehicle number"
              required
              value={formData.vehicleNumber}
              onChange={handleChange}
            />

            <FormInput
              name="vehicleCapacity"
              label="Vehicle Capacity (kg)"
              type="number"
              placeholder="Enter capacity"
              required
              value={formData.vehicleCapacity.toString()}
              onChange={handleChange}
            />

            <FormInput
              name="rentalPrice"
              label="Rental Price ($/day)"
              type="number"
              placeholder="Enter price per day"
              required
              value={formData.rentalPrice.toString()}
              onChange={handleChange}
            />

            <FormInput
              name="location"
              label="Location"
              placeholder="Enter location"
              required
              value={formData.location}
              onChange={handleChange}
            />

            {/* Image Upload */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-300">Vehicle Image (Optional)</label>

              {imagePreview ? (
                <div className="relative w-full h-48 rounded-xl overflow-hidden border border-white/10">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  {isUploading && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <p className="text-white text-sm font-medium">Uploading...</p>
                    </div>
                  )}
                  {!isUploading && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-2 right-2 p-1 bg-black/60 rounded-full text-white hover:bg-red-500/80 transition-colors">
                      <X size={16} />
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-36 rounded-xl border-2 border-dashed border-white/10 hover:border-primary/50 bg-white/5 hover:bg-white/8 transition-all flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-primary">
                  <ImagePlus size={28} />
                  <span className="text-sm font-medium">Click to upload image</span>
                  <span className="text-xs text-slate-600">PNG, JPG, WEBP up to 10MB</span>
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageSelect}
              />
            </div>

            <div className="flex gap-4 mt-2">
              <Button
                type="submit"
                isLoading={isLoading || isUploading}
                className="flex-1 bg-gradient-accent text-white font-semibold"
                radius="full">
                Add Vehicle
              </Button>
              <Button
                type="button"
                variant="bordered"
                onPress={() => router.push("/admin/dashboard/vehicles")}
                className="flex-1 border-white/10 text-slate-400"
                radius="full">
                Cancel
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </main>
  );
}
