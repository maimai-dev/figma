import { RouterProvider } from "react-router";
import { router } from "./routes";
import { useEffect } from "react";

export default function App() {
  // Add some global styles for hiding scrollbars but keeping functionality
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .hide-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .hide-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-0 sm:p-4 md:p-8">
      {/* Mobile Simulator Wrapper */}
      <div className="w-full max-w-md h-screen sm:h-[850px] bg-white sm:rounded-[40px] sm:shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 w-full h-full overflow-y-auto overflow-x-hidden hide-scrollbar bg-[#F5F7FA]">
          <RouterProvider router={router} />
        </div>
      </div>
    </div>
  );
}
