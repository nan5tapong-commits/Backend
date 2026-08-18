const prisma = require('../prisma');

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await prisma.Category.findMany(); // เปลี่ยนเป็น Category C ตัวใหญ่
        res.json(categories);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Get Categories Unsuccess" });
    }
};

exports.createCategory = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).json({ message: "Name is required" });
        const newCategory = await prisma.Category.create({ data: { name } }); // เปลี่ยนเป็น Category C ตัวใหญ่
        res.status(201).json(newCategory);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Add Category Unsuccess" });
    }
};