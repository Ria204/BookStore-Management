import { Router } from "express";
import auth from "../../app/middlewares/auth";
import { userRole } from "../auth/auth.constant";
import { reviewController } from "./review.controller";

const router = Router();

router.post('/add/:bookId', auth(userRole.user), reviewController.addReview);
router.put('/update/:reviewId', auth(userRole.user), reviewController.updateReview);
router.delete('/delete/:reviewId', auth(userRole.user), reviewController.deleteReview);
router.get('/rating/:bookId', auth(userRole.user), reviewController.averageRating);


export const reviewRoutes = router;