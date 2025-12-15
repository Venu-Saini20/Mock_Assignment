import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchProducts, deleteProduct } from "../redux/Thunk/productThunk";
import { Navbar } from "./Navbar";
import { AddProduct } from "./AddNewProduct";
import { Trash2, Search, Plus } from "lucide-react";
import { EditProductModal } from "./EditProduct";

export const Product = () => {
  const dispatch = useDispatch();
  const { products, error , loading } = useSelector((state) => state.productSlice);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
  };

  

  const openEditModal = (product) => {
    setSelectedProduct(product);
    setIsEditOpen(true);
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
    setSelectedProduct(null);
  };

  const closeAddModal = () => {
    setIsAddProductOpen(false);
  };

  const filteredProducts = products?.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchCategory = category === "all" || item.category === category;

    return matchSearch && matchCategory;
  });
  return (
    <>
      <Navbar />

      <div className="w-full flex justify-center mt-6">
        <div className="flex items-center gap-4 w-full max-w-3xl">
          {/* Search Bar is here */}
          <div className="flex items-center w-full bg-white border rounded-xl px-4 h-12 shadow-sm">
            <Search className="text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search by title or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full ml-2 outline-none"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-12 px-4 border rounded-xl bg-white shadow-sm"
          >
            <option value="all">All</option>
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewelery</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
          </select>

          <button
            onClick={() => setIsAddProductOpen(true)}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white 
                 px-5 h-12 rounded-xl shadow hover:bg-blue-700 transition w-[40%]"
          >
            <Plus size={20} />
            Add Product
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
      {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-6">
          {filteredProducts?.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-xl p-4"
            >
              <div className="w-full h-52 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="object-contain w-full h-full p-3 transition-transform duration-300 hover:scale-105"
                />
              </div>

              <p className="text-sm text-blue-600 mt-3 font-medium capitalize">
                {item.category}
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mt-1 line-clamp-1">
                {item.title}
              </h3>

              <div className="flex items-center mt-2">
                <span className="text-yellow-500 text-xl">⭐</span>
                <span className="ml-2 text-sm text-gray-600">
                  {" "}
                  {item?.rating?.rate ?? 0}
                </span>
                <span className="ml-1 text-xs text-gray-500">
                  ({item?.rating?.count ?? 0})
                </span>
              </div>

              <p className="text-2xl font-bold text-gray-900 mt-3">
                ₹{item.price}
              </p>

              <div className="flex items-center justify-between mt-5 gap-3">
                <button
                  onClick={() => openEditModal(item)}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 transition"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {isEditOpen && (
        <EditProductModal
          product={selectedProduct}
          open={isEditOpen}
          onClose={closeEditModal}
        />
      )}
      {isAddProductOpen && (
        <AddProduct 
        open={isAddProductOpen} 
        onClose={closeAddModal} />
      )}
    </>
  );
};
