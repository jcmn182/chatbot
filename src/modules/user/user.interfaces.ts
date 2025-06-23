import { Document, Types } from 'mongoose';

export interface IUserGoogleCalendar {
    accessToken: string;
    refreshToken: string;
    tokenExpiry: Date | undefined;
    calendarId: string;
    metadata?: Record<string, any>;
}

export interface IUserDocument extends IUser, Document {
    _id: Types.ObjectId;
    googleCalendar?: IUserGoogleCalendar;
}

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
    googleCalendar?: IUserGoogleCalendar;
}

export interface IGoogleCalendarConnectionUser {
    userId: Types.ObjectId | string;
    accessToken: string;
    refreshToken: string;
    redirectUri: string;
}

export type UpdateUserBody = Partial<IUser>;
