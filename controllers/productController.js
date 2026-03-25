const Product = require('../schemas/productSchema');
const Inventory = require('../schemas/inventorySchema');

exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);

        // Tạo inventory tương ứng
        await Inventory.create({
            product: product._id
        });

        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};