import OpenAI from 'openai';

const functionDefinition: OpenAI.Chat.Completions.ChatCompletionTool[] = [
    {
        type: 'function',
        function: {
            name: '',
            description: '',
            parameters: {
                type: '',
                properties: {
                    skill: {
                        type: 'string',
                        description: '',
                    },
                    limit: {
                        type: 'number',
                        description:
                            '',
                    },
                    callId: {
                        type: 'string',
                        description:
                            '',
                    },
                    WiContactId: {
                        type: 'string',
                        description:
                            '',
                    },
                    startAt: {
                        type: 'string',
                        fromat: 'YYYY-MM-DD',
                        description:
                            '',
                    },
                    endAt: {
                        type: 'string',
                        fromat: 'YYYY-MM-DD',
                        description:
                            '',
                    },
                    status: {
                        type: 'string',
                        description:
                            '',
                    },
                },
                required: [''],
            },
        },
    },
];

export default functionDefinition;
