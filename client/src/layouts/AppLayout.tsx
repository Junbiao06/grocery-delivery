import { Outlet } from "react-router-dom";
import AppTopBanner from "./components/AppTopBanner";

const AppLayout = () => {
  return (
    <>
      <AppTopBanner />
      <p>navbar</p>
      <main className="min-h-screen">
        <Outlet />
      </main>
      <p>footer</p>
      <p>cartsidebar</p>
    </>
  );
};

export default AppLayout;
