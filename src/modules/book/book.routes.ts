import auth from "../../app/middlewares/auth.js";
import { userRole } from "../auth/auth.constant.js";
import { bookController } from "./book.controller.js";
import { Router } from "express";

const router = Router();

router.post("/add", auth(userRole.author), bookController.addBook);
router.get("/all", auth(userRole.author, userRole.user), bookController.allBooks);
router.get("/my", auth(userRole.author), bookController.getMyBooks);
router.put("/update/:id", auth(userRole.author), bookController.updateBook);
router.delete("/delete/:id", auth(userRole.author), bookController.deleteBook);
router.get("/", bookController.searchBooks);
router.patch("/restore/:id", auth(userRole.author), bookController.restoreBook);
router.get("/:id", auth(userRole.author, userRole.user), bookController.singleBook);

export const bookRoutes = router;
