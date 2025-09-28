import { Schema, Types, Model } from 'mongoose';
import { app } from '../db.module';
import { IUserDocument } from './user.interfaces';

const UserSchema: Schema = new Schema(
    {
        _id: { type: Types.ObjectId, required: true },
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        active: { type: Boolean, required: false, default: false },
        stats: {
            tokenUsage: { type: Number, required: false, default: 0 },
        },
        googleCalendar: {
            refreshToken: { type: String },
            tokenExpiry: { type: Date || undefined },
            calendarId: { type: String },
            metadata: { type: Schema.Types.Mixed },
        },
        webResources: { type: [String], required: true, default: [] },
        filesIds: { type: [String], required: true, default: [] },
        filesNames: { type: [String], required: true, default: [] },
    },
    { timestamps: true }
);

const User: Model<IUserDocument> = app.model<IUserDocument>('User', UserSchema);

export default User;
