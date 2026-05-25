import { bookController } from "./book.controller.js";
import { Router } from "express";

const router = Router();

router.post('/add', bookController.addBook);
router.get('/all', bookController.allBooks);
router.get('/:id', bookController.singleBook);
router.put('/update/:id', bookController.updateBook);
router.delete('/delete/:id', bookController.deleteBook);

export const BookRoutes = router;