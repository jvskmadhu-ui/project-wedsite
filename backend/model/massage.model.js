import mongoos from "mongoose";
const massageSchema = new mongoos.Schema({
    coverageId: {
        type: String,
        required: true,
    },
    userId: {
        type: String,
        required: true,
    },
    desc: {
        type: String,
        required: true,
    },
    img: {
        type: String,
    },
}, { timestamps: true });
const Massage = mongoos.model("Massage", massageSchema);
export default Massage;