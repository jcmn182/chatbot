import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { Types } from 'mongoose';
import { google } from 'googleapis';

import GoogleOAuthService from '../../../modules/google/googleOAuth.service';
import GoogleUserCalendarService from '../../../modules/google/googleUserCalendar.service';
import UserServices from '../../../modules/user/user.service';

class GoogleController {
    // POST /calendar/event
    public static async insertEvent(
        req: Request,
        res: Response
    ): Promise<void> {
        const userId = new Types.ObjectId(req.headers.userid as string);
        const { event, calendarId } = req.body;

        const user = await UserServices.getById(userId);
        const refreshToken = user?.google?.refreshToken;

        if (!refreshToken) {
            res.status(httpStatus.BAD_REQUEST).json({
                message: 'Missing refresh token',
            });
            return;
        }

        const auth = GoogleOAuthService.fromRefreshToken(refreshToken);
        const inserted = await GoogleUserCalendarService.insertEvent(
            auth,
            calendarId || 'primary',
            event
        );

        res.status(httpStatus.CREATED).json({
            status: 'success',
            data: inserted,
        });
    }

    // POST /calendar/availability
    public static async getFreeBusy(
        req: Request,
        res: Response
    ): Promise<void> {
        const userId = new Types.ObjectId(req.headers.userid as string);
        const { calendarId, timeMin, timeMax } = req.body;

        const user = await UserServices.getById(userId);
        const refreshToken = user?.google?.refreshToken;

        if (!refreshToken) {
            res.status(httpStatus.BAD_REQUEST).json({
                message: 'Missing refresh token',
            });
            return;
        }

        const auth = GoogleOAuthService.fromRefreshToken(refreshToken);
        const busy = await GoogleUserCalendarService.getFreeBusy(
            auth,
            calendarId || 'primary',
            timeMin,
            timeMax
        );

        res.status(httpStatus.OK).json({ status: 'success', data: busy });
    }

    // GET /calendar/events
    public static async listEvents(req: Request, res: Response): Promise<void> {
        const userId = new Types.ObjectId(req.headers.userid as string);
        const { calendarId = 'primary', timeMin, timeMax } = req.query;

        const user = await UserServices.getById(userId);
        const refreshToken = user?.google?.refreshToken;

        if (!refreshToken) {
            res.status(httpStatus.BAD_REQUEST).json({
                message: 'Missing refresh token',
            });
            return;
        }

        const auth = GoogleOAuthService.fromRefreshToken(refreshToken);
        const calendar = google.calendar({ version: 'v3', auth });

        const events = await calendar.events.list({
            calendarId: calendarId as string,
            timeMin: timeMin as string,
            timeMax: timeMax as string,
            singleEvents: true,
            orderBy: 'startTime',
        });

        res.status(httpStatus.OK).json({
            status: 'success',
            data: events.data.items,
        });
    }

    // POST /calendar/create
    public static async createCalendar(
        req: Request,
        res: Response
    ): Promise<void> {
        const userId = new Types.ObjectId(req.headers.userid as string);
        const { summary } = req.body;

        const user = await UserServices.getById(userId);
        const refreshToken = user?.google?.refreshToken;

        if (!refreshToken) {
            res.status(httpStatus.BAD_REQUEST).json({
                message: 'Missing refresh token',
            });
            return;
        }

        const auth = GoogleOAuthService.fromRefreshToken(refreshToken);
        const calendar = google.calendar({ version: 'v3', auth });

        const created = await calendar.calendars.insert({
            requestBody: { summary },
        });

        res.status(httpStatus.CREATED).json({
            status: 'success',
            data: created.data,
        });
    }
}

export default GoogleController;
