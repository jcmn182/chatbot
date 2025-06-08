import { Types } from 'mongoose';

export interface IUser {
    _id?: Types.ObjectId;
    name: string;
    email: string;
    timeZone: string;
    createAt: Date;
    active?: boolean;
    stats?: {
        tokenUsage: number;
    };
    google?: {
        refreshToken?: string;
    };
}

export type UpdateUserBody = Partial<IUser>;
