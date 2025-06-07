/* eslint-disable import/no-extraneous-dependencies */
import { google, calendar_v3 } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';

class GoogleUserCalendarService {
    public static async insertEvent(
        auth: OAuth2Client,
        calendarId: string,
        event: calendar_v3.Schema$Event
    ): Promise<calendar_v3.Schema$Event> {
        const calendar = google.calendar({ version: 'v3', auth });
        const response = await calendar.events.insert({
            calendarId,
            requestBody: event,
        });
        return response.data;
    }

    public static async getFreeBusy(
        auth: OAuth2Client,
        calendarId: string,
        timeMin: string,
        timeMax: string
    ): Promise<calendar_v3.Schema$TimePeriod[]> {
        const calendar = google.calendar({ version: 'v3', auth });
        const response = await calendar.freebusy.query({
            requestBody: {
                timeMin,
                timeMax,
                items: [{ id: calendarId }],
            },
        });
        return response.data.calendars?.[calendarId]?.busy ?? [];
    }
}

export default GoogleUserCalendarService;
