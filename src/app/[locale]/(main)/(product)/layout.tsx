import React from "react";

const Layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return <div className='pt-24 pb-4 sm:mx-4 lg:mx-4 xl:mx-12'>{children}</div>;
};

export default Layout;
