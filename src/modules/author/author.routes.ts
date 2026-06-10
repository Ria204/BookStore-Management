import auth from "../../app/middlewares/auth.js";
import { userRole } from "../auth/auth.constant.js";
import { authorController } from "./author.controller.js";
import { Router } from "express";

const router = Router();

router.post("/create", authorController.addAuthor);
router.get("/all", authorController.allAuthor);
router.put("/updateAuthor/:id", auth(userRole.author), authorController.updateAuthor);
router.delete("/deleteAuthor/:id", auth(userRole.author), authorController.deleteAuthor);
router.get("/dashboard", auth(userRole.author), authorController.getAuthorDashboard);
router.get("/authorId/:id", authorController.authorID);


export const authorRoute = router;
