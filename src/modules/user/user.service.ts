import { Types } from 'mongoose';
import httpStatus from 'http-status';
import User from './user.model';
import {
    IGoogleCalendarConnectionUser,
    IUser,
    IUserDocument,
    IUserGoogleCalendar,
} from './user.interfaces';
import ApiError from '../errors/ApiError';
import GoogleOAuthService from '../common/google/googleAuth.service';
import GoogleCalendarService from '../common/google/googleCalendar.service';

class UserServices {
    public static async getById(
        userId: Types.ObjectId | string
    ): Promise<IUserDocument | null> {
        const user = await User.findById(userId);
        if (!user) {
            throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
        }
        return user;
    }

    public static async create(user: IUser): Promise<IUser> {
        const { email } = user;
        const existingUser = await User.findOne({
            email,
        });
        if (existingUser) {
            throw new ApiError(
                httpStatus.CONFLICT,
                'User already exists with this email'
            );
        }
        const createdUser = await User.create(user);

        return createdUser;
    }

    public static async connectUserCalendar(
        calendarUserConectionInputs: IGoogleCalendarConnectionUser
    ): Promise<{ calendarId?: string }> {
        const { userId, refreshToken } = calendarUserConectionInputs;
        const user = await this.getById(userId);
        if (!user) {
            throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
        }

        const client = await GoogleOAuthService.getClient(refreshToken);
        const calendar = await GoogleCalendarService.getPrimaryCalendar(client);

        user.googleCalendar = {
            refreshToken,
            tokenExpiry: undefined,
            calendarId: calendar.id || 'primary',
            metadata: {
                summary: calendar.summary,
                timeZone: calendar.timeZone,
            },
        } as IUserGoogleCalendar;

        await user.save();

        return { calendarId: user.googleCalendar.calendarId };
    }

    public static async getUserMeetingData(userId: Types.ObjectId): Promise<{
        refreshToken: string;
        timezone: string;
    }> {
        const user = await this.getById(userId);
        if (!user) {
            throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
        }

        return {
            refreshToken: user.googleCalendar!.refreshToken,
            timezone: user.timeZone || 'America/Mexico_City',
        };
    }
}

export default UserServices;
