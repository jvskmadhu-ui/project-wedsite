export const fn = (req, res) => {
    res.input(user = req.body);
    res.send("create gig");

}
export const deletegig = (req, res) => {
    res.send("delete gig");
}
