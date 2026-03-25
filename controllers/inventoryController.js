const Inventory = require('../schemas/inventorySchema');

exports.getAll = async (req, res) => {
    try {
        const data = await Inventory.find().populate('product');
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const data = await Inventory.findById(req.params.id).populate('product');

        if (!data) {
            return res.status(404).json({ message: 'Không tìm thấy inventory' });
        }

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.addStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;

        if (!product || quantity <= 0) {
            return res.status(400).json({ message: 'Dữ liệu không hợp lệ' });
        }

        const inv = await Inventory.findOne({ product });

        if (!inv) {
            return res.status(404).json({ message: 'Không tìm thấy inventory' });
        }

        inv.stock += quantity;

        await inv.save();
        res.json(inv);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.removeStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;

        if (!product || quantity <= 0) {
            return res.status(400).json({ message: 'Dữ liệu không hợp lệ' });
        }

        const inv = await Inventory.findOne({ product });

        if (!inv) {
            return res.status(404).json({ message: 'Không tìm thấy inventory' });
        }

        if (inv.stock < quantity) {
            return res.status(400).json({ message: 'Không đủ hàng' });
        }

        inv.stock -= quantity;

        await inv.save();
        res.json(inv);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.reserve = async (req, res) => {
    try {
        const { product, quantity } = req.body;

        if (!product || quantity <= 0) {
            return res.status(400).json({ message: 'Dữ liệu không hợp lệ' });
        }

        const inv = await Inventory.findOne({ product });

        if (!inv) {
            return res.status(404).json({ message: 'Không tìm thấy inventory' });
        }

        if (inv.stock < quantity) {
            return res.status(400).json({ message: 'Không đủ hàng để giữ' });
        }

        inv.stock -= quantity;
        inv.reserved += quantity;

        await inv.save();
        res.json(inv);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.sold = async (req, res) => {
    try {
        const { product, quantity } = req.body;

        if (!product || quantity <= 0) {
            return res.status(400).json({ message: 'Dữ liệu không hợp lệ' });
        }

        const inv = await Inventory.findOne({ product });

        if (!inv) {
            return res.status(404).json({ message: 'Không tìm thấy inventory' });
        }

        if (inv.reserved < quantity) {
            return res.status(400).json({ message: 'Không đủ hàng đã giữ' });
        }

        inv.reserved -= quantity;
        inv.soldCount += quantity;

        await inv.save();
        res.json(inv);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};