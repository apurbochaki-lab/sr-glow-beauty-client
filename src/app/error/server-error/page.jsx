"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ServerError({ error, reset }) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error("Server Error:", error);
    }, [error]);

    return (
        <section className="min-h-screen w-full bg-[#FAF6F0] dark:bg-[#201720] flex items-center justify-center px-4 py-16">
            <div className="w-full max-w-lg text-center">
                {/* Warning Icon Badge */}
                <div className="relative inline-block mb-6">
                    <span className="font-playfair text-[110px] sm:text-[140px] font-bold leading-none text-[#762D49]/10 dark:text-[#EBC9D0]/10 select-none">
                        500
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#762D49] to-[#3B1E2E] border border-[#B98A52]/40 flex items-center justify-center shadow-lg">
                            <svg className="w-8 h-8 text-[#FAF6F0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <h1 className="font-playfair text-2xl sm:text-3xl font-semibold text-[#30232B] dark:text-[#F9F3EF]">
                    Something Went Wrong
                </h1>
                <p className="mt-3 font-dm-sans text-sm leading-6 text-[#30232B]/65 dark:text-[#EBC9D0]/75 max-w-md mx-auto">
                    We encountered an unexpected error while processing your request. Please try again, or return to the home page if the issue persists.
                </p>

                <div className="mx-auto mt-6 h-[2px] w-12 rounded-full bg-[#B98A52]" />

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                        onClick={() => reset()}
                        className="w-full sm:w-auto px-6 py-2.5 bg-[#762D49] hover:bg-[#5E223B] text-[#FAF6F0] font-semibold text-sm rounded-lg shadow-md transition-all duration-200 cursor-pointer"
                    >
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="w-full sm:w-auto px-6 py-2.5 border border-[#B98A52] bg-[#FAF6F0] dark:bg-[#30232B] hover:bg-[#F4E3E3] dark:hover:bg-[#3B2A33] text-[#30232B] dark:text-[#F9F3EF] font-medium text-sm rounded-lg transition-all duration-200"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </section>
    );
}