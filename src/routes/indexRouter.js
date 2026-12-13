import {Router} from "express";
import authorsRouter from "./authorsRouter.js";
import postsRouter from "./postsRouter.js";


const router = Router();    

router.use("/posts", postsRouter);
router.use("/authors", authorsRouter);


export default router;
