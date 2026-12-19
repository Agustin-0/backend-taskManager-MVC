import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { SALT_ROUNDS} from "../../config.js";

const Schema = mongoose.Schema

const userSchema = new Schema({
    // _id: ObjectId,
    username: {
        type: String,
        required: [true, "Name is required"],
        maxlength: [24, 'The name must not exceed 24 characters'],
        trim:true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid email format"], // valida la estructura del gmail
        maxlength: [60,'The email must not exceed 30 characters.']
    },
    password: {
        type: String,
        required: [true, 'the password is require'],
        minlength: [6, 'The password must be at least 6 characters long'],
        maxlength: [24, 'The password must not exceed 24 characters.']
    }
}, { timestamps: true }) // agrega automáticamente dos campos a cada usuario: createdAt (cuándo se creó) y updatedAt (cuándo se modificó por última vez).

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
});

/*el .pre('save', async function(){...}) significa que justo antes de cree y guarde el schema, ejecuta la funcion 
*/
export default mongoose.model("user", userSchema)