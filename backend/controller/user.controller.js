
import User from '../models/user.model.js'
import jwt from 'jsonwebtoken';

export const deleteuser = async (req, res) => {
    const user = await User.findById(req.params.id);
    const token = req.cookies.access_token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: "Forbidden" });
        }
        if (decoded.id !== user._id.toString()) {
            return res.status(403).json({ message: "Forbidden" });
        }
    });

    const updateuser = async (req, res) => {
        const user = await User.findById(req.params.id);
        const token = req.cookies.access_token;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(403).json({ message: "Forbidden" });
            }
            if (decoded.id !== user._id.toString()) {
                return res.status(403).json({ message: "Forbidden" });
            }
        });
        try {
            const updateduser = await User.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
            res.status(200).json(updateduser);
        } catch (error) {
            res.status(500).json(error);
        }
    }
}
