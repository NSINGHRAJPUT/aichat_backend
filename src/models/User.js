import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true,
    },
    password:{
        type:String,
        required:false,
    },
    picture:{
        type:String,
        default:"https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fresources%2Fimages%2Fphoto%2Fdefault-avatar-profile-icon-vector-image-1840117193&psig=AOvVaw35V_oO-fIY8f66YtUxIhjB&ust=1753320779212000&source=images&cd=vfe&opi=89978449&ved=0CBEQjRxqFwoTCLjIx8LxkYgDFQAAAAAdAAAAABAE",
        trim:true,
    },
    googleId:{
        type:String,
        trim:true,
        unique:true,
    },
    isPremium:{
        type:Boolean,
        default:false,
    }
}, {timestamps:true});

const User = mongoose.model("User", userSchema);

export default User;