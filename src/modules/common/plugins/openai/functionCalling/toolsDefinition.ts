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
