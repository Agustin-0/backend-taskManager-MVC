import mongoose from "mongoose";

const Schema = mongoose.Schema

const taskSchema = new Schema({
    title: {
        type: String,
        minlength: [1, 'There must be at least 1 character to create the task'],
        required: true
    },
    text: {
        type: String,
        maxlength: [500,'The character limit is 500.']
    },
    status: {
        type: String,
        lowercase: true,
        trim:true,
        enum: {
        values: ['pending', 'completed'],
        message: '{VALUE} no es un estado válido',
        },
        default: 'pending',
        required: true,
    },
    ownerUser: { 
        type: mongoose.Schema.Types.ObjectId,
        ref:"user",
        required: true
    },
},{ timestamps: true })

// Debe estar relacionado con un id de algun user.
// Debe empzar como falsa, para ser una tarea necesita poder marcarse como hecha o sin hacer

export default mongoose.model("task", taskSchema)