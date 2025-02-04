import OpenAI from 'openai';

const getSummariesInRangeOfDates: OpenAI.Beta.Assistants.AssistantTool = {
    type: 'function',
    function: {
        name: 'getSummariesInRangeOfDates',
        description:
            'Get summaries of agent phone call ratings within a range of dates given by the user in date format YYYY-MM-DD',
        parameters: {
            type: 'object',
            properties: {
                startAt: {
                    type: 'string',
                    description:
                        'The start date of the range, e.g., 2024-01-01',
                },
                endAt: {
                    type: 'string',
                    description:
                        'The end date of the range, e.g., 2024-01-02, must be greater than startAt',
                },
                dateRange: {
                    type: 'string',
                    enum: ['day', 'week', 'month', 'year'],
                    description: 'The range of dates to summarize',
                },
                skillId: {
                    type: 'string',
                    description:
                        'The skill ID in Mongo ObjectId format  to filter the summaries',
                },
            },
            required: ['startAt', 'endAt', 'dateRange', 'skillId'],
        },
    },
};

const getAnalysis: OpenAI.Beta.Assistants.AssistantTool = {
    type: 'function',
    function: {
        name: 'getAnalysisInRangeOfDates',
        description:
            'Get analysis of calls in a range of dates given by the user in date format YYYY-MM-DD',
        parameters: {
            type: 'object',
            properties: {
                startAt: {
                    type: 'string',
                    description:
                        'The start date of the range, e.g., 2024-01-01',
                },
                endAt: {
                    type: 'string',
                    description:
                        'The end date of the range, e.g., 2024-01-02, must be greater than startAt',
                },
            },
            required: ['startAt', 'endAt'],
        },
    },
};

const getUserRanking: OpenAI.Beta.Assistants.AssistantTool = {
    type: 'function',
    function: {
        name: 'getUsersRankingInRangeOfDates',
        description:
            'Gets the rank of a skill for all users in a range of dates, in date format YYYY-MM-DD',
        parameters: {
            type: 'object',
            properties: {
                skillId: {
                    type: 'string',
                    description: 'The skill ID in Mongo ObjectId format',
                },
                startAt: {
                    type: 'string',
                    description:
                        'The start date of the range, e.g., 2024-01-01',
                },
                endAt: {
                    type: 'string',
                    description:
                        'The end date of the range, e.g., 2024-01-02, must be greater than startAt',
                },
            },
            required: ['skillId', 'startAt', 'endAt'],
        },
    },
};

const functionCallingDefinitions = [
    getSummariesInRangeOfDates,
    getAnalysis,
    getUserRanking,
];
export default functionCallingDefinitions;
