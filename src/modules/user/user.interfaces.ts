import { Document, Model, Types } from 'mongoose';
export interface IUser {
    _id?: Types.ObjectId;
    name: string;
    email: string;
    timeZone: string;
    createAt: Date;
    active?: boolean;
    stats?:{
        tokenUsage: number;
    }
}

export type UpdateUserBody = Partial<IUser>;