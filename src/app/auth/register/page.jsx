"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const RegisterPage = () => {
    // Form Data State
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        image: "",
    });

    // UI & Validation States
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    // Input Change Handler
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        // Clear specific error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    // Validation Logic
    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = "Full name is required";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        // Password validation: Upper & Lower case mix + min 6 chars
        const hasUpperCase = /[A-Z]/.test(formData.password);
        const hasLowerCase = /[a-z]/.test(formData.password);
        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        } else if (!hasUpperCase || !hasLowerCase) {
            newErrors.password = "Password must include both upper and lower case letters";
        }

        if (!formData.image.trim()) {
            newErrors.image = "Image URL is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const router = useRouter()

    // Register Handler (Better Auth logic will be added later)
    const handleRegister = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        // console.log("Register Data:", formData);
        // TODO: Add Better Auth signup code here

        const { data, error } = await authClient.signUp.email({
            name: formData.fullName,
            email: formData.email,
            password: formData.password,
            image: formData.image,

            callbackURL: "/shop"
        })

        if (!error) {
            toast.success("Login successful")
            router.push("/shop")
        } else {
            toast.error("Something went wrong! Try later");
        }

        console.log("Data:", data)
        console.log("Error:", error)
    };




    // Google Login Handler (Primary Method)
    const handleGoogle = async () => {
        // TODO: Add Better Auth Google OAuth code here
        // console.log("Trigger Google Login");

        const google = await authClient.signIn.social({
            provider: "google"
        })

        if (google?.data?.redirect) {
            // router.push("/shop")
            toast.success("Please wait...")
        }
        else {
            toast.error("Something went wrong! Try Later...")
        }
        // console.log("Google login done...", google)
    };









    return (
        <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-[#F4E3E3] p-8">

                {/* Header */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-[#3B1E2E]">Create Account</h1>
                    <p className="text-sm text-[#7A2E4D]/80 mt-1">
                        Join SR Glow Beauty to explore exclusive skincare & jewellery
                    </p>
                </div>

                {/* Primary Method: Google Login */}
                <button
                    type="button"
                    onClick={handleGoogle}
                    className="w-full flex items-center justify-center gap-3 py-2.5 px-4 border border-[#C9A66B] rounded-lg bg-[#FAF6F0] hover:bg-[#F4E3E3] text-[#3B1E2E] font-medium transition-all duration-200 mb-5 cursor-pointer"
                >
                    {/* Google Logo SVG */}
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                            fill="#4285F4"
                            d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                        />
                        <path
                            fill="#34A853"
                            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                        />
                        <path
                            fill="#FBBC05"
                            d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                        />
                        <path
                            fill="#EA4335"
                            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                        />
                    </svg>
                    Continue with Google
                </button>

                {/* Divider */}
                <div className="flex items-center my-5">
                    <div className="flex-1 h-px bg-[#F4E3E3]"></div>
                    <span className="px-3 text-xs text-[#7A2E4D]/60 uppercase tracking-wider">Or register with email</span>
                    <div className="flex-1 h-px bg-[#F4E3E3]"></div>
                </div>

                {/* Register Form */}
                <form onSubmit={handleRegister} className="space-y-4">

                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-[#3B1E2E] mb-1">Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="w-full px-4 py-2.5 rounded-lg border border-[#F4E3E3] bg-[#FAF6F0]/50 text-[#3B1E2E] focus:outline-none focus:border-[#7A2E4D] focus:ring-1 focus:ring-[#7A2E4D] transition"
                        />
                        {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-[#3B1E2E] mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@mail.com"
                            className="w-full px-4 py-2.5 rounded-lg border border-[#F4E3E3] bg-[#FAF6F0]/50 text-[#3B1E2E] focus:outline-none focus:border-[#7A2E4D] focus:ring-1 focus:ring-[#7A2E4D] transition"
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-[#3B1E2E] mb-1">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Min 6 chars, A-Z & a-z"
                                className="w-full px-4 py-2.5 pr-10 rounded-lg border border-[#F4E3E3] bg-[#FAF6F0]/50 text-[#3B1E2E] focus:outline-none focus:border-[#7A2E4D] focus:ring-1 focus:ring-[#7A2E4D] transition"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A2E4D]/70 hover:text-[#7A2E4D] cursor-pointer"
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? (
                                    // Eye Off SVG
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                    </svg>
                                ) : (
                                    // Eye On SVG
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="block text-sm font-medium text-[#3B1E2E] mb-1">Profile Image URL</label>
                        <input
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://example.com/photo.jpg"
                            className="w-full px-4 py-2.5 rounded-lg border border-[#F4E3E3] bg-[#FAF6F0]/50 text-[#3B1E2E] focus:outline-none focus:border-[#7A2E4D] focus:ring-1 focus:ring-[#7A2E4D] transition"
                        />
                        {errors.image && <p className="text-xs text-red-600 mt-1">{errors.image}</p>}
                    </div>

                    {/* Register Button */}
                    <button
                        type="submit"
                        className="w-full py-2.5 px-4 bg-[#7A2E4D] hover:bg-[#5E223B] text-[#FAF6F0] font-semibold rounded-lg shadow-md transition-all duration-200 cursor-pointer mt-2"
                    >
                        Register
                    </button>
                </form>

                {/* Login Link */}
                <p className="text-center text-sm text-[#3B1E2E]/80 mt-6">
                    Already have an account?{" "}
                    <Link href="/auth/login" className="text-[#7A2E4D] font-semibold hover:text-[#C9A66B] underline transition">
                        Login Here
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;