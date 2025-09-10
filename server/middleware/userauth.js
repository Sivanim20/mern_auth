import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
    const { token } = req.cookies;

    if (!token) {
        return res.status(401).json({ success: false, message: "Not Authorized, login again" });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        if (tokenDecode.id) {
            req.userId = tokenDecode.id; // ✅ attach safely
            next();
        } else {
            return res.status(401).json({ success: false, message: "Not Authorized, login again" });
        }
    } catch (error) {
        res.status(401).json({ success: false, message: error.message });
    }
};

export default userAuth;
