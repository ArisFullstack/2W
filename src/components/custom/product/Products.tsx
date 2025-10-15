"use client";

import { Cart, StarFill } from "@/common/icon/iconify";
import Image from "next/image";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { H4, H5, P, Span } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useCartStore } from "@/stores/cart.store";

interface Product {
  id: string;
  name: string;
  path: string;
  price: string;
  image: string;
  description?: string;
}

const Products = ({ product, height = "h-68" }: { product: Product; height?: string }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(
      <P>
        Đã thêm <Span className='text-primary'>{product.name}</Span> vào giỏ hàng
      </P>
    );
  };

  return (
    <Card className='p-0'>
      <CardContent className='p-0'>
        <div className='p-0 rounded-t-lg relative overflow-hidden'>
          <motion.div whileHover={{ scale: 1.15 }} transition={{ duration: 0.3 }}>
            <Image
              className={cn("w-full object-cover", height)}
              alt={product.name}
              width={400}
              height={400}
              src={product.image || "/assets/empty.png"}
            />
          </motion.div>

          <div className='icon'>
            <div className='absolute hover:scale-110 inset-3 text-primary dark:bg-white bg-black/85 rounded-full flex justify-center items-center transition duration-300'>
              {
                <div
                  className='size-full flex justify-center items-center'
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleAddToCart();
                  }}
                >
                  <Cart className='size-8' />
                </div>
              }
            </div>
          </div>
        </div>

        <div className='p-2'>
          <H5 className='text-primary uppercase truncate'>{product.name}</H5>
          <P className='line-clamp-1'>{product?.description || "Không có mô tả"}</P>
          <div className='flex items-center justify-between'>
            <H4 className='font-semibold text-destructive'>{product.price}</H4>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Products;
