import type React from "react";

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div>
      DashboardLayout
      <div>{children}</div>
    </div>
  );
};

export default DashboardLayout;
