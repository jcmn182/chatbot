import { google, calendar_v3 } from 'googleapis';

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
