import OpenAI from 'openai';

const functionDefinition: OpenAI.Chat.Completions.ChatCompletionTool[] = [
    {
        type: 'function',
        function: {
            name: 'get_calls',
            description: 'Get calls by some filters ',
            parameters: {
                type: 'object',
                properties: {
                    skill: {
                        type: 'string',
                        description: 'the skill to get the calls, is required',
                    },
                    limit: {
                        type: 'number',
                        description:
                            'the number of call to retrieve , is a optional parameter by the fault is a number 10',
                    },
                    callId: {
                        type: 'string',
                        description:
                            'is a optional parameter to get a call by its id',
                    },
                    WiContactId: {
                        type: 'string',
                        description:
                            'is a optional parameter to get a call by its WiContactId',
                    },
                    startAt: {
                        type: 'string',
                        fromat: 'YYYY-MM-DD',
                        description:
                            'is a optional parameter to get a call or calls by a date, we can use this parameter to get calls in a range of dates using startAt as a start date or to get calls from startAt to forward',
                    },
                    endAt: {
                        type: 'string',
                        fromat: 'YYYY-MM-DD',
                        description:
                            'is a optional parameter to get a call or calls by a date, we can use this parameter to get calls in a range of dates using endAt as a end date or to get calls from endAt to backwards',
                    },
                    status: {
                        type: 'string',
                        description:
                            'optional parameter to get a call or calls by a its status',
                    },
                },
                required: ['skill'],
            },
        },
    },
];

export default functionDefinition;
