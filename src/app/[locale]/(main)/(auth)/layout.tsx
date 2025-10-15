import React from "react";
import Image from "next/image";
import { H5 } from "@/components/ui/typography";

const Layout = async ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <>
      <div className='flex flex-col'>
        <div className='pt-24 flex items-center justify-center min-h-[100dvh] px-2.5 bg-[url(https://api.tuhoc3donline.com/uploads/image/Info/1730810269761.jpg)] bg-center bg-cover bg-fixed '>
          <div className='bg-slate-800/20 dark:bg-slate-300/15 flex backdrop-blur-sm mb-4 w-[1000px] h-[730px] border-2 border-black/30 rounded-3xl shadow-lg backdrop-brightness-100 backdrop-saturate-50 overflow-hidden'>
            <div className='flex items-center justify-center max-md:hidden flex-1 h-full bg-slate-100/35 rounded-r-[25%]'>
              <div className='relative'>
                <Image
                  src={"https://www.tuhoc3donline.com/login/full-moon.png"}
                  width={350}
                  height={350}
                  alt='123'
                />
                <H5 className='text-base text-center'>
                  Created By <span className='text-primary'>Aris</span> All Rights Reserved
                </H5>
              </div>
            </div>

            <div className='flex-1 flex items-center justify-center'>
              <div className='w-[80%] max-sm:w-[90%]'>{children}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
