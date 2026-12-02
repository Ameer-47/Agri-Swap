const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 12;

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Full name is required."],
            trim: true,
            minlength: [2, "Full name must be at least 2 characters."],
            maxlength: [80, "Full name cannot exceed 80 characters."]
        },
        email: {
            type: String,
            required: [true, "Email address is required."],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address."]
        },
        password: {
            type: String,
            required: [
                function () {
                    return !this.googleId && (!Array.isArray(this.authProviders) || this.authProviders.includes("local"));
                },
                "Password is required."
            ],
            minlength: [8, "Password must be at least 8 characters."],
            select: false
        },
        googleId: {
            type: String,
            trim: true,
            unique: true,
            sparse: true
        },
        authProviders: {
            type: [String],
            enum: ["local", "google"],
            default: ["local"]
        },
        avatar: {
            type: String,
            trim: true
        },
        role: {
            type: String,
            enum: ["Member", "Admin"],
            default: "Member"
        },
        createdAt: {
            type: Date,
            default: Date.now,
            immutable: true
        }
    },
    {
        versionKey: false,
        toJSON: {
            transform: (_doc, ret) => {
                ret.id = ret._id ? ret._id.toString() : undefined;
                delete ret._id;
                delete ret.password;
                delete ret.googleId;
                return ret;
            }
        }
    }
);

// Hash password automatically before saving whenever it is created or modified
userSchema.pre("save", async function () {
    if (!this.isModified("password") || !this.password) {
        return;
    }
    this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
});

// Compare candidate plain-text password against stored bcrypt hash
userSchema.methods.comparePassword = async function (candidatePassword) {
    if (typeof candidatePassword !== "string" || !this.password) {
        return false;
    }
    return bcrypt.compare(candidatePassword, this.password);
};

// Return sanitized public user object without sensitive fields
userSchema.methods.toSafeObject = function () {
    return {
        id: this._id.toString(),
        name: this.name,
        email: this.email,
        role: this.role,
        avatar: this.avatar || undefined,
        authProviders:
            Array.isArray(this.authProviders) && this.authProviders.length > 0
                ? this.authProviders
                : ["local"],
        createdAt: this.createdAt
    };
};

module.exports = mongoose.model("User", userSchema);
