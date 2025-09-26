import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "../utils/axios";
import Loading from "./Loading";
import { ProductContext } from "../utils/Context";
import { toast } from "react-toastify";

const Details = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useContext(ProductContext);
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  // const getsingleProducts=async()=>{
  //   try{
  //     const{data}=await axios.get(`/products/${id}`)
  //     setProduct(data)
  //   }catch(e){
  //     console.log(e)
  //   }
  // }
  useEffect(() => {
    if (!product) {
      setProduct(products.filter((p) => p.id == id)[0]);
    }
    // getsingleProducts()
  }, []);
const productDeleteHandler = (id) => {
  const filterProduct = products.filter((p) => p.id !== id);
  setProducts(filterProduct);
  localStorage.setItem("products", JSON.stringify(filterProduct));
  toast.success("Product deleted succefully"),
  navigate("/"); // go back to home after delete
};
  return product ? (
    <div className="w-[70%] flex justify-between h-full m-auto p-[8%] items-center gap-10">
      <img
        className="object-contain w-[60%] h-[95%] max-h-[700px]"
        src={`${product.image}`}
        alt="Product"
      />
      <div className="content w-[35%] h-[40%] mb-[15%]">
        <h1 className="text-3xl font-semibold leading-snug">{product.title}</h1>
        <h3 className="text-zinc-400 my-4">{product.category}</h3>
        <h1 className="text-red-500 mb-4 text-2xl">{product.price}</h1>
        <p className="mb-6 text-sm text-zinc-700 leading-relaxed">
          {product.description}
        </p>

        {/* Buttons */}
        <div className="flex gap-3">
          <Link
            to={`/edit/${product.id}`}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Edit
          </Link>
          <button
            onClick={()=>productDeleteHandler(product.id)}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Details;
