import { Loader } from "lucide-react";
import React from "react";

export const LoadingSpiner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader className="animate-spin h-10 w-10 text-blue-500" />
      <p className="mt-4 text-lg font-semibold text-gray-700">Loading...</p>
    </div>
  );
}
