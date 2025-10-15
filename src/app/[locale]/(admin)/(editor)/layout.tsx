import React from "react";

const Layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return <div className='h-[100dvh] overflow-hidden'>{children}</div>;
};

export default Layout;
