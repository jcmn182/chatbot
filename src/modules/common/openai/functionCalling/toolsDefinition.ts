/* eslint-disable import/prefer-default-export */

import OpenAI from 'openai';

export const storeUserData: OpenAI.Beta.Assistants.AssistantTool = {
    type: 'function',
    function: {
        name: 'storeUserData',
        description:
            'store the user data in the database, this function is called when the user interacts with the assistant and the assistant ask to the user to store the data',
        parameters: {
            type: 'object',
            properties: {
                name: {
                    type: 'string',
                    description:
                        'The name of the user, this is the name that the user provide to the assistant',
                },
                email: {
                    type: 'string',
                    description:
                        'The email of the user, this is the email that the user provide to the assistant (Optional)',
                },
                number: {
                    type: 'string',
                    description: 'The telephone number of the user (Optional)',
                },
            },
            required: ['number', 'name', 'email'],
            additionalProperties: false,
        },
        strict: true,
    },
};

export const scheduleMeeting: OpenAI.Beta.Assistants.AssistantTool = {
    type: 'function',
    function: {
        name: 'scheduleMeeting',
        description:
            "Schedules a meeting in the user's Google Calendar and generates a Google Meet link. Requires meeting title, start and end time, and optionally attendees and a description.",
        parameters: {
            type: 'object',
            properties: {
                summary: {
                    type: 'string',
                    description:
                        "The title of the meeting. This should be inferred from the user's message.",
                },
                description: {
                    type: 'string',
                    description:
                        'A description of the meeting (optional). Extracted from the conversation.',
                },
                start: {
                    type: 'string',
                    description:
                        'The start time of the meeting in ISO 8601 format.',
                },
                end: {
                    type: 'string',
                    description:
                        'The end time of the meeting in ISO 8601 format.',
                },
                attendees: {
                    type: 'array',
                    description: 'Optional list of attendee email OE emails.',
                    items: {
                        type: 'string',
                        description:
                            'Email of an attendee Extracted from the conversation.',
                    },
                },
            },
            required: ['summary', 'start', 'end', 'attendees', 'description'],
            additionalProperties: false,
        },
        strict: true,
    },
};
