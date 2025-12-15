import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { editProduct } from "../redux/Thunk/productThunk";
import { Modal} from "@mui/material";


export const EditProductModal = ({ product, onClose }) => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(product.title);
  const [price, setPrice] = useState(product.price);
  const [category, setCategory] = useState(product.category);

  const handleUpdate = () => {
    dispatch(
      editProduct({
        id: product.id,
        updatedData: { title, price, category },
      })
    );
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
    
    <div className="fixed inset-0 flex items-center justify-center">
      <div className="bg-white rounded-xl p-6 w-96">
        <h2 className="text-xl font-bold mb-4">Edit Product</h2>
        <input
          className="w-full mb-2 p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full mb-2 p-2 border rounded"
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        <input
          className="w-full mb-4 p-2 border rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Update
          </button>
        </div>
      </div>
    </div>
    </Modal>
  );
};
