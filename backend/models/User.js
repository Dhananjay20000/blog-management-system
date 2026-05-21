import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const ROLES = ['Super Admin', 'Editor', 'Author', 'Viewer/User'];

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    role: {
      type: String,
      enum: ROLES,
      default: 'Viewer/User',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// PURE ASYNC PRE-SAVE (No manual 'next' callback parameter to avoid scope injection conflicts)
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  try {
    const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;
    const salt = await bcrypt.genSalt(saltRounds);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (err) {
    throw new Error(err);
  }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export { ROLES };
export const User = mongoose.model('User', userSchema);