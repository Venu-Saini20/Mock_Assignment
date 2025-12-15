import { createAsyncThunk } from "@reduxjs/toolkit";
import { getProductsApi, addProductApi,deleteProductApi,editProductApi} from "../Api/productApi";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async (_, thunkAPI) => {
    try {
      return await getProductsApi();
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

export const addNewProduct = createAsyncThunk(
  "products/add",
  async (newProduct, thunkAPI) => {
    try {
      return await addProductApi(newProduct);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id, thunkAPI) => {
    try {
      return await deleteProductApi(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

export const editProduct = createAsyncThunk(
  "products/edit",
  async ({ id, updatedData }, thunkAPI) => {
    try {
      const data = await editProductApi(id, updatedData);
      return { id, data };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);
