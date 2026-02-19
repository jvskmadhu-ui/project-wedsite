export const register = async (req, res) => {
    try {
        const newuser = new User(req.body);
        res.send("register");
    } catch (error) {
        res.status(500).send(error);
    }

    await newuser.save();
    res.status(200).send("User has been created");

}
export const login = async (req, res) =>
    res.User.findOne({ username: req.body.username }, (err, user) => {
        if (err) {
            return res.status(500).json(err);
        }
        if (!user) {
            return res.status(404).json("User not found");
        }
        if (user.password !== req.body.password) {
            return res.status(400).json("Wrong password");
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        res.cookie("access_token", token, { httpOnly: true }).status(200).json(user);
    });

export const logout = (req, res) => {
    res.clearCookie("access_token").status(200).json("User has been logged out");
}



