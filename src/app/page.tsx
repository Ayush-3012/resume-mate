"use client";
import { useRouter } from "next/navigation";
import { useFormContext } from "@/context/FormContext";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const { setData } = useFormContext();

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phonenumber: "",
    position: "",
    description: "",
  });

  const validateForm = (formData: FormData) => {
    const name = formData.get("name")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const phone = formData.get("phonenumber")?.toString().trim() || "";
    const position = formData.get("position")?.toString().trim() || "";
    const description = formData.get("description")?.toString().trim() || "";

    const newErrors = {
      name: name ? "" : "Name is required.",
      email: /^\S+@\S+\.\S+$/.test(email) ? "" : "Invalid email address.",
      phonenumber:
        /^\d{10,}$/.test(phone) && phone.length === 10
          ? ""
          : "Phone must be at least 10 digits.",
      position: position ? "" : "Position is required.",
      description: description ? "" : "Description is required.",
    };

    setErrors(newErrors);

    return Object.values(newErrors).every((err) => err === "");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    if (!validateForm(formData)) return;

    const newUser = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phonenumber: Number(formData.get("phonenumber")),
      position: formData.get("position") as string,
      description: formData.get("description") as string,
    };

    setData(newUser);
    router.push("/pdf");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          PDF Generator Form
        </h2>

        <div>
          <input
            name="name"
            placeholder="Enter your name"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <input
            name="phonenumber"
            type="text"
            placeholder="Enter your phone number"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.phonenumber && (
            <p className="text-red-500 text-sm mt-1">{errors.phonenumber}</p>
          )}
        </div>

        <div>
          <input
            name="position"
            placeholder="Enter your position"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.position && (
            <p className="text-red-500 text-sm mt-1">{errors.position}</p>
          )}
        </div>

        <div>
          <textarea
            name="description"
            placeholder="Enter the description"
            rows={4}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          ></textarea>
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
          )}
        </div>

        <div className="flex justify-center items-center">
          <button
            type="submit"
            className="bg-blue-600 text-white w-full cursor-pointer px-4 py-2 rounded hover:bg-blue-700 transition-all"
          >
            View PDF
          </button>
        </div>
      </form>
    </div>
  );
}
