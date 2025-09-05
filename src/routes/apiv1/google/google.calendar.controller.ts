import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { Types } from 'mongoose';
import GoogleCalendarService from '../../../modules/common/google/googleCalendar.service';
import GoogleOAuthService from '../../../modules/common/google/googleAuth.service';
import UserServices from '../../../modules/user/user.service';

class GoogleCalendarController {
    public static async createCalendar(req: Request, res: Response) {
        const userId = new Types.ObjectId(req.userId);
        const { name } = req.body;
        const { refreshToken } = await UserServices.getUserMeetingData(userId);
        const client = await GoogleOAuthService.getClient(refreshToken);
        const calendar = await GoogleCalendarService.createCalendar(
            client,
            name
        );
        res.status(httpStatus.OK).json({
            success: true,
            message: 'Calendar created successfully.',
            calendar,
        });
    }

    public static async getCalendars(req: Request, res: Response) {
        const userId = new Types.ObjectId(req.userId);
        const { refreshToken } = await UserServices.getUserMeetingData(userId);
        const client = await GoogleOAuthService.getClient(refreshToken);
        const calendars = await GoogleCalendarService.getCalendars(client);
        res.status(httpStatus.OK).json({
            success: true,
            message: 'Calendar created successfully.',
            calendars,
        });
    }
}

export default GoogleCalendarController;
