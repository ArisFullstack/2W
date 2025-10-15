import { H4, P } from "@/components/ui/typography";
import { formatDate } from "@/lib/format";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Pages = ({ pages }: { pages: any }) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-md:gap-4 md:gap-6'>
      {pages.map((post) => (
        <article
          key={post.path}
          className='overflow-hidden bg-[#fff] dark:bg-[#161616bd] transition-transform duration-300 rounded-lg shadow-lg hover:scale-105 focus-within:ring-2'
        >
          <Link href={post.path} className='block'>
            <Image
              width={500}
              height={500}
              src={post?.seo?.socialImage || "/assets/empty.png"}
              alt={post.description}
              className='object-cover w-full h-64'
              loading='lazy'
            />
          </Link>

          <div className='p-4'>
            <H4 className='!mb-1 capitalize text-primary'>{post?.seo?.title || post.name}</H4>
            <H4 className='text-base text-justify line-clamp-4'>{post?.seo?.description}</H4>

            <div className='flex items-center justify-between mt-2'>
              <span className='text-gray-500 dark:text-gray-400'>{formatDate(post.updatedAt)}</span>

              <Link href={post.path}>
                <P className='text-primary !my-0 flex justify-center items-center'>
                  Xem thêm <ChevronRight className='size-5' />
                </P>
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default Pages;
