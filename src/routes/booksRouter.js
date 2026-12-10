import {Router} from "express";
const booksRouter = Router();    

booksRouter.get("/", (req, res, next) => {
    try {   
        res.status(200).json([{id: 1, title: "1984"}]);
    } catch (error) {
        next(error);
    }
});

export default booksRouter;