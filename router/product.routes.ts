import { Router } from "express";
import { getAllProducts, getOneProduct, addProduct, updateProduct, deleteProduct, bestSellingProducts } from "../controller/products.controller";

const productRouter = Router();

productRouter.get("/get_all_products", getAllProducts);
productRouter.get("/get_one_product/:id", getOneProduct);
productRouter.post("/add_product", addProduct);
productRouter.put("/update_product/:id", updateProduct);
productRouter.delete("/delete_product/:id", deleteProduct);
productRouter.get("/best_selling_products", bestSellingProducts);

export default productRouter;