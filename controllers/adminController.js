const { usersData } = require('../models/users');

const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;

        const deletedUser = await usersData.findByIdAndDelete(userId);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted successfully", deletedUser });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user", error: error.message });
    }
};

module.exports = { deleteUser };