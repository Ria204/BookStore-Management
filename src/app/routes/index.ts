import { Router } from "express";
import { AuthorRoute } from "../../modules/author/author.routes.js";
import { BookRoutes } from "../../modules/book/book.routes.js";

const router = Router();

const moduleRoutes = [
    {
        path : "/author",
        route : AuthorRoute,
    },
    {
        path : "/books",
        route : BookRoutes,
    }
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));


export default router;