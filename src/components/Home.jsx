import React, { useContext, useEffect, useState } from "react";
import Nav from "./Nav";
import { Link, useLocation } from "react-router-dom";
import { ProductContext } from "../utils/Context";
import Loading from "./Loading";
import axios from "../utils/axios";

const Home = () => {
  const [products] = useContext(ProductContext);
  const [filterProducts,setfilterProducts]=useState(null)
  const {search} = useLocation();
  // ye mujhe search me jo bhi milega de dega laake likea agar jwllery pe click kiya to jewelley wala query parameter mil jayega
  // abhi exact category nikalne ke liye ham use string me convert krke find kr lenge
  const category=decodeURIComponent(search.split("=")[1]);

  const getproductCategory= async()=>{
    try{
      const {data}=await axios.get(`/products/category/${category}`)
      setfilterProducts(data)
    } catch(e){
      console.log(e)
    }
  };
  useEffect(()=>{
    if(!filterProducts || category=="undefined") setfilterProducts(products);
    if (category!="undefined") {
      setfilterProducts(products.filter((p=>p.category===category)))
      // getproductCategory()
    }
  },[category,products])
  console.log(filterProducts)
  return products ? (
    <div className="h-screen w-screen flex">
      <Nav />
      <div className="w-[85%] h-auto p-10 flex flex-wrap gap-3 overflow-y-auto items-start ">
        {filterProducts && filterProducts.map((item, index) => {
          return (
            <Link 
              key={index}
              to={`/details/${item.id}`}
              className="border shadow rounded w-[18%] h-[30vh] flex flex-col justify-center items-center p-3 hover:shadow-lg transition"
            >
              <div
                className="hover:scale-110 transform transition mb-3 w-full h-[70%] bg-contain bg-no-repeat bg-center"
                style={{
                  backgroundImage: `url(${item.image})`,
                }}
              ></div>
              <h1 className="hover:text-blue-400 mt-2 font-semibold text-sm text-center line-clamp-2">
                {item.title}
              </h1>
            </Link>
          );
        })}
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Home;
