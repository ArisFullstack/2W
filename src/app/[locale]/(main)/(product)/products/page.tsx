import { getProductApi } from "@/common/api/product.api";
import React from "react";
import Products from "@/components/custom/product/Products";
import Empty from "@/components/custom/others/Empty";

const Product = async () => {
  const products = await getProductApi();
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-[1200px] mx-auto'>
      {products?.length > 0 ? (
        products?.map((product) => <Products key={product.id} height='h-56' product={product} />)
      ) : (
        <Empty />
      )}
    </div>
  );
};

export default Product;
