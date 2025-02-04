import { Schema, Types, Document, Model } from 'mongoose';
import { app } from '../db.module';
import { IUser } from './user.interfaces';

export interface IUserDocument extends IUser, Document { _id: Types.ObjectId; }

const UserSchema: Schema = new Schema({
    _id: { type: Types.ObjectId, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    timeZone: { type: String, required: true },
    createAt: { type: Date, required: true },
    active: { type: Boolean, required: false, default: false },
    stats: {
        tokenUsage: { type: Number, required: false, default: 0 },
    }
});

const User: Model<IUserDocument> = app.model<IUserDocument>(
    'User',
    UserSchema
);

export default User;
