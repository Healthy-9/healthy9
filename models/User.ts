
import mongoose, { Schema, Model } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  mobile: string;
  password: string;
  isEmailVerified: boolean;
  googleId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    mobile: {
      type: String,
      required: [true, "Mobile number is required"],
      trim: true,
    },

    // password: {
    //   type: String,
    //   required: function () {
    //     return !this.googleId;
    //   },
    //   select: false,
    // },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    // isEmailVerified: {
    //   type: Boolean,
    //   default: false,
    // },

    googleId: {
      type: String,
      sparse: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;
