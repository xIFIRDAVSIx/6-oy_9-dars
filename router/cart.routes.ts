import { Router } from "express";
import { getAllCart, getOneCart, addCart, updateCart, deleteCart } from "../controller/cart.controller";

const cartRouter = Router();

cartRouter.get("/get_all_carts", getAllCart);
cartRouter.get("/get_one_cart/:id", getOneCart);
cartRouter.post("/add_cart", addCart);
cartRouter.put("/update_cart/:id", updateCart);
cartRouter.delete("/delete_cart/:id", deleteCart);

export default cartRouter;