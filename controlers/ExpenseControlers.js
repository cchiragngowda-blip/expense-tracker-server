import expenseSchema from "../models/expenseSchema.js";
export const addexpenses = async (req, res) => {
    try {
        const { title, amount, category } = req.body;
        const newExpense = await expenseSchema.create({
            title: title,
            amount: amount,
            category: category,
        });
        res.json({ success: true, message: "new entry added" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "somne internal error" })
    }
}
export const getexpenses = async (req, res) => {
    try {
        const allexpense = await expenseSchema.find();
        res.json({ success: true, expenses: allexpense })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "somne internal error" })
    }
}
export const deleteexpenses = async (req, res) => {
    try {
        const expense = await expenseSchema.findById(req.params.id);
        if (!expense) {
            res.json({ success: false, message: "entry not found" })
        } else {
            await expenseSchema.findByIdAndDelete(req.params.id)
            res.json({ success: true, message: "entry deleted!" })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "somne internal error" })
    }
}
export const updatexpenses = async (req, res) => {
    try {
        const expense = await expenseSchema.findById(req.params.id);
        if (!expense) {
            res.json({ success: false, message: "entry not found" })
        } else {
            const modifiedExpense = {};
            const { title, amount, category } = req.body;
            if (title) modifiedExpense.title = title;
            if (amount) modifiedExpense.amount = amount;
            if (category) modifiedExpense.category = category;
            await expenseSchema.findByIdAndUpdate(req.params.id, modifiedExpense);
            res.json({ success: true, message: "entry updated" })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "somne internal er" })
    }
}
export const getsingleexpenses = async (req, res) => {
    try {
        const expense = await expenseSchema.findById(req.params.id)
        res.json({ success: true, expensedetails: expense })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "somne internal er" })
    }
}