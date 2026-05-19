import { Toaster } from "react-hot-toast";

const AppToaster = () => {
  return (
    <Toaster
      position="top-right"
      gutter={12}
      containerStyle={{
        top: 16,
        right: 16,
        left: 16,
      }}
      toastOptions={{
        duration: 3000,
        style: {
          background: "#1B3022",
          color: "#fff",
          borderRadius: "0.75rem",
          fontSize: "0.875rem",
        },
      }}
    />
  );
};

export default AppToaster;
