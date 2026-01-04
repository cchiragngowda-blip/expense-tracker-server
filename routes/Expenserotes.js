import express from 'express';
import { addexpenses, 
    deleteexpenses, 
    getexpenses,
    getsingleexpenses, 
    updatexpenses } from '../controlers/ExpenseControlers.js';
const router=express.Router();

router.post("/insert",addexpenses)
router.get("/View-all",getexpenses)
router.get("/View/:id",getsingleexpenses)
router.put("/edit/:id",updatexpenses)
router.delete("/delete/:id",deleteexpenses)

export default router;
