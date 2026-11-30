"use client";

import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
};

const Loading = () => {
  return (
    // Centering the spinner perfectly both vertically and horizontally on the screen
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <ClipLoader
        color="#3b82f6" // Fixed: Passed your explicit brand hex color string directly (Tailwind blue-500)
        loading={true}  // Fixed: Hardcoded to true so it spins while the page loads
        cssOverride={override}
        size={150}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
};

export default Loading;