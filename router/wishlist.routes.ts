import { Router } from "express";
import { getAllWishlist, getOneWishlist, addWishlist, updateWishlist, deleteWishlist } from "../controller/wishlist.controller";

const wishlistRouter = Router();

wishlistRouter.get("/wishlists", getAllWishlist);
wishlistRouter.get("/wishlists/:id", getOneWishlist);
wishlistRouter.post("/wishlists", addWishlist);
wishlistRouter.put("/wishlists/:id", updateWishlist);
wishlistRouter.delete("/wishlists/:id", deleteWishlist);

export default wishlistRouter;