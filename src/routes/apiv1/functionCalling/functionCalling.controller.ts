import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { Types } from 'mongoose';
import { INewClient } from '../../../modules/functionCalling/functionCalling.interfaces';
import FunctionCallingServices from '../../../modules/functionCalling/functionCalling.service';
import GoogleOAuthService from '../../../modules/common/google/googleAuth.service';
import GoogleCalendarService from '../../../modules/common/google/googleCalendar.service';
import UserServices from '../../../modules/user/user.service';

class FunctionCallingController {
    public static async storeUserData(
        req: Request,
        res: Response
    ): Promise<void> {
        const userId = new Types.ObjectId(req!.headers!.userid as string);

        const { name, email, number } = req.body;

        const newClient: INewClient = {
            name,
            email: email || '',
            number: number || '',
        };

        const newClientSaved = FunctionCallingServices.storeClientsData(
            userId,
            newClient
        );

        res.status(httpStatus.CREATED).json({
            status: 'success',
            data: newClientSaved,
        });
    }

    public static async createEventWithMeet(req: Request, res: Response) {
        const userId = new Types.ObjectId(req.userId);
        const { summary, description, start, end, attendees } = req.body;
        const { refreshToken, timezone } =
            await UserServices.getUserMeetingData(userId);
        const client = await GoogleOAuthService.getClient(refreshToken);

        const { event, meetLink, appleCalendarICS, googleCalendarICS } =
            await GoogleCalendarService.createEventWithMeet(client, {
                summary,
                description,
                start,
                end,
                attendees,
                timezone,
            });
        return res.status(httpStatus.OK).json({
            success: true,
            message: 'Event created successfully.',
            event,
            meetLink,
            appleCalendarDownloadUrl: appleCalendarICS,
            googleCalendarDownloadUrl: googleCalendarICS,
        });
    }
}

export default FunctionCallingController;
