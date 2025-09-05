import { google, calendar_v3 } from 'googleapis';
import httpStatus from 'http-status';
import { v4 as uuidv4 } from 'uuid';
import { ApiError } from '../../errors';
import CalendarFileBuilder from './googleCalendarFileBuilder';
import { IcsFileManager } from '../plugins/icsFileManager';

class GoogleCalendarService {
    static async getPrimaryCalendar(
        client: any
    ): Promise<calendar_v3.Schema$Calendar> {
        const calendar = google.calendar({ version: 'v3', auth: client });
        const { data } = await calendar.calendars.get({
            calendarId: 'primary',
        });
        return data;
    }

    static async createEventWithMeet(
        client: any,
        eventDetails: {
            summary: string;
            description?: string;
            start: string;
            end: string;
            attendees?: string[];
            timezone: string;
        }
    ): Promise<any> {
        const calendar = google.calendar({ version: 'v3', auth: client });
        const event: calendar_v3.Schema$Event = {
            summary: eventDetails.summary,
            description: eventDetails.description,
            start: {
                dateTime: eventDetails.start,
                timeZone: eventDetails.timezone,
            },
            end: {
                dateTime: eventDetails.end,
                timeZone: eventDetails.timezone,
            },
            attendees: eventDetails.attendees
                ? eventDetails.attendees.map((email) => ({ email }))
                : undefined,
            conferenceData: {
                createRequest: {
                    requestId: uuidv4(),
                    conferenceSolutionKey: { type: 'hangoutsMeet' },
                },
            },
        };

        const { data } = await calendar.events.insert({
            calendarId: 'primary',
            requestBody: event,
            conferenceDataVersion: 1,
        });

        const meetLink =
            data.hangoutLink ||
            data.conferenceData?.entryPoints?.find(
                (ep: any) => ep.entryPointType === 'video'
            )?.uri ||
            null;

        if (!meetLink) {
            throw new ApiError(
                httpStatus.BAD_REQUEST,
                'No Meet link was generated for the event'
            );
        }

        const fullEventDetails = {
            ...eventDetails,
            location: meetLink,
        };
        const appleKey = `calendar/${uuidv4()}-apple.ics`;
        const googleKey = `calendar/${uuidv4()}-google.ics`;

        const appleCalendarFile: string =
            CalendarFileBuilder.generateAppleCalendarICS(fullEventDetails);
        const googleCalendarFile: string =
            CalendarFileBuilder.generateGoogleCalendarICS(fullEventDetails);

        const appleCalendarICS = await IcsFileManager.uploadFile(
            appleCalendarFile,
            appleKey
        );
        const googleCalendarICS = await IcsFileManager.uploadFile(
            googleCalendarFile,
            googleKey
        );

        console.log(`Apple Calendar ICS uploaded to: ${appleCalendarICS}`);
        console.log(`Google Calendar ICS uploaded to: ${googleCalendarICS}`);

        return {
            event: data,
            meetLink,
            appleCalendarICS,
            googleCalendarICS,
        };
    }

    static async createCalendar(
        client: any,
        name: string
    ): Promise<calendar_v3.Schema$CalendarListEntry> {
        const calendar = google.calendar({ version: 'v3', auth: client });
        const { data } = await calendar.calendars.insert({
            requestBody: {
                summary: name,
            },
        });
        if (data.id) {
            await calendar.calendarList.insert({
                requestBody: { id: data.id },
            });
        }
        return data as calendar_v3.Schema$CalendarListEntry;
    }

    static async getCalendars(
        client: any
    ): Promise<calendar_v3.Schema$CalendarList> {
        const calendar = google.calendar({ version: 'v3', auth: client });
        const { data } = await calendar.calendarList.list();
        return data;
    }
}

export default GoogleCalendarService;
