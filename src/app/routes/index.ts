import { Router } from "express";
import { authorRoute } from "../../modules/author/author.routes.js";
import { bookRoutes } from "../../modules/book/book.routes.js";
import { authorizationRoute } from "../../modules/auth/auth.routes.js";
import { reviewRoutes } from "../../modules/review/review.routes.js";
import { wishlistRoutes } from "../../modules/wishlist/wishlist.routes.js";

const router = Router();

const moduleRoutes = [
    {
        path : "/author",
        route : authorRoute,
    },
    {
        path : "/books",
        route : bookRoutes,
    },
    {
        path : "/authorization",
        route : authorizationRoute,
    },
    {
        path : "/review",
        route : reviewRoutes,
    },
    {
        path : "/wishlist",
        route : wishlistRoutes,
    }
]

moduleRoutes.forEach((route) => router.use(route.path, route.route));


export default router;