import { AuthorController } from "./author.controller.js";
import { Router } from "express";

const router = Router();

router.post("/create", AuthorController.AddAuthor);
router.get("/all", AuthorController.AllAuthor);
router.put("/updateAuthor/:id", AuthorController.UpdateAuthor);
router.delete("/deleteAuthor/:id", AuthorController.DeleteAuthor);
router.get("/:id", AuthorController.AuthorID);



export const AuthorRoute = router;
