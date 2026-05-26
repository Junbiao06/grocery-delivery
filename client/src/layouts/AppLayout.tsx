import { Outlet } from "react-router-dom";
import AppTopBanner from "./components/AppTopBanner";
import AppNavbar from "./components/AppNavbar";
import AppFooter from "./components/AppFooter";
import AppCartSidebar from "./components/AppCartSidebar";

const AppLayout = () => {
  return (
    <>
      <AppTopBanner />
      <AppNavbar />
      <main className="min-h-screen w-full max-w-full overflow-x-clip">
        <Outlet />
      </main>
      <AppFooter />
      <AppCartSidebar />
    </>
  );
};

export default AppLayout;
