import { Router } from "express";
import auth from "../../app/middlewares/auth";
import { userRole } from "../auth/auth.constant";
import { wishlistController } from "./wishlist.controller";

const router = Router();

router.post("/add-wishlist/:bookId", auth(userRole.user), wishlistController.addWishlist);
router.delete("/delete-wishlist/:bookId", auth(userRole.user), wishlistController.removeWishlist);
router.get("/view-wishlist", auth(userRole.user), wishlistController.viewWishlist);

export const wishlistRoutes = router;