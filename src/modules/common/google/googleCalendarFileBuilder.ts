import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

type EventDetails = {
    summary: string;
    description?: string;
    start: string;
    end: string;
    location?: string;
};

class CalendarFileBuilder {
    static generateAppleCalendarICS(event: EventDetails): string {
        const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
CALSCALE:GREGORIAN
BEGIN:VEVENT
DTSTAMP:${this.formatICSDate(new Date())}
DTSTART:${this.formatICSDate(new Date(event.start))}
DTEND:${this.formatICSDate(new Date(event.end))}
SUMMARY:${event.summary}
DESCRIPTION:${event.description || ''}
LOCATION:${event.location || ''}
STATUS:CONFIRMED
BEGIN:VALARM
TRIGGER:-PT10M
ACTION:DISPLAY
DESCRIPTION:Reminder
END:VALARM
END:VEVENT
END:VCALENDAR
    `.trim();

        const fileName = `event-apple-${uuidv4()}.ics`;
        const filePath = path.join('/tmp', fileName);
        fs.writeFileSync(filePath, icsContent, 'utf8');
        return filePath;
    }

    static generateGoogleCalendarICS(event: EventDetails): string {
        const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
CALSCALE:GREGORIAN
BEGIN:VEVENT
DTSTAMP:${this.formatICSDate(new Date())}
DTSTART:${this.formatICSDate(new Date(event.start))}
DTEND:${this.formatICSDate(new Date(event.end))}
SUMMARY:${event.summary}
DESCRIPTION:${event.description || ''}
LOCATION:${event.location || ''}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR
    `.trim();

        const fileName = `event-google-${uuidv4()}.ics`;
        const filePath = path.join('/tmp', fileName);
        fs.writeFileSync(filePath, icsContent, 'utf8');
        return filePath;
    }

    private static formatICSDate(date: Date): string {
        return `${date.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`;
    }
}

export default CalendarFileBuilder;
