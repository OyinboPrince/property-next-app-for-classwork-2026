
import Navbar from "@/components/Navbar";
import "@/app/globals.css";
import Footer from "@/components/Footer";
import AuthProvider from "@/components/AuthProvider";
import { CurrencyProvider } from "@/components/CurrencyContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { GlobalProvider } from "@/GlobalContext"

export const metadata = {
  title: {
    default: "Property App | Find Your Dream Home",
    template: "%s | Property App",
  },
  description: "Search for desired property with ease",
  keywords: [
    "property rentals",
    "house for rent",
    "for rent",
    "rental",
    "rent a property",
  ],
};

const RootLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <GlobalProvider>
          <CurrencyProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <ToastContainer />
          </CurrencyProvider>
          </GlobalProvider>
        </AuthProvider>
      </body>
    </html>
  );
};

export default RootLayout;
