import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add } from "../store/cartSlice";
import { fetchProduct } from "../store/productSlice";

export default function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.data); // depends on your slice structure
  const status = useSelector((state) => state.product.status);

  const addProduct = (product) => {
    dispatch(add(product));
  };

  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  if (status === "loading") {
    return <h3>Loading...</h3>;
  }

  return (
    <>
      <h2>Product List</h2>
      {products.map((product) => (
        <div
          key={product.id}
          style={{ border: "1px solid #ccc", margin: "10px", padding: "5px" }}
        >
          <h1>{product.title}</h1>
          <img src={product.image} alt={product.title} style={{ width: "100px" }} />
          <h3>${product.price}</h3>
          <button
            onClick={() => addProduct(product)}
            className="btn btn-primary"
          >
            Add to cart
          </button>
        </div>
      ))}
    </>
  );
}
