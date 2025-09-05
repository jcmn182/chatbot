/* eslint-disable no-await-in-loop */
import OpenAIClient from 'openai';
import fs from 'fs';
import config from 'config';
import httpStatus from 'http-status';
import { Types } from 'mongoose';
import { ApiError } from '../../errors';
import {
    ASSISTANT_INSTRUCTIONS,
    IDoParams,
    IHeaders,
    IOpenAIRun,
    IOpenAIThread,
    LastMessage,
    ThreadResponse,
    UpdateAssistant,
} from '../../assistant/assistant.interface';
import functionsDefinitions from './functionCalling/functions';
import {
    scheduleMeeting,
    storeUserData,
} from './functionCalling/toolsDefinition';

function throwApiError() {
    throw new ApiError(
        httpStatus.INTERNAL_SERVER_ERROR,
        'An error occurred while processing message'
    );
}

class OpenAI {
    private openAiClient: OpenAIClient;

    constructor() {
        const apiKey: string = config.get('openAI.token');
        this.openAiClient = new OpenAIClient({ apiKey });
    }

    private async createVectorStore(
        files: string[],
        name: string
    ): Promise<string> {
        const vector: OpenAIClient.Beta.VectorStores.VectorStore =
            await this.openAiClient.beta.vectorStores.create({
                name,
            });
        const fileStreams: fs.ReadStream[] = files.map((path) =>
            fs.createReadStream(path)
        );
        await this.openAiClient.beta.vectorStores.fileBatches.uploadAndPoll(
            vector.id,
            { files: fileStreams }
        );
        return vector.id;
    }

    private async updateAssistantWithVectorStore(
        assistantId: string,
        vectorStoreId: string
    ): Promise<string | null> {
        const assistantUpdated = await this.openAiClient.beta.assistants.update(
            assistantId,
            {
                tool_resources: {
                    file_search: {
                        vector_store_ids: [vectorStoreId],
                    },
                },
            }
        );
        return assistantUpdated.name;
    }

    private async getRunResponse(run: IOpenAIRun, threadId: string) {
        let isDone = false;
        let runResponse = {} as IOpenAIRun;
        while (!isDone) {
            runResponse = await this.openAiClient.beta.threads.runs.retrieve(
                threadId,
                run.id
            );
            isDone =
                runResponse.status !== 'queued' &&
                runResponse.status !== 'in_progress';
        }
        if (runResponse.status === 'failed') throwApiError();
        return runResponse;
    }

    public async createAssistant(user_id: Types.ObjectId, name: string) {
        const assistantResponse =
            await this.openAiClient.beta.assistants.create({
                instructions: ASSISTANT_INSTRUCTIONS,
                model: 'gpt-4o-mini-2024-07-18',
                name,
                description: `Assistant created by user ${user_id}`,
                tools: [
                    { type: 'file_search' },
                    storeUserData,
                    scheduleMeeting,
                ],
            });
        return assistantResponse;
    }

    private async handleRequiresAction(run: IOpenAIRun, headers: IHeaders) {
        const runToolOutputs = run.required_action!.submit_tool_outputs;
        if (!runToolOutputs || !runToolOutputs.tool_calls) throwApiError();

        const toolOutputs = runToolOutputs.tool_calls.map(async (tool) => {
            const functionName = tool.function.name;
            const functionHandler = functionsDefinitions[functionName];
            const params: any = JSON.parse(tool.function.arguments);
            if (!functionHandler) throwApiError();
            const response = await functionHandler(params, headers);

            return {
                tool_call_id: tool.id,
                output: JSON.stringify(response),
            };
        });
        const toolOutputsResolved = await Promise.all(toolOutputs);
        const newRun =
            await this.openAiClient.beta.threads.runs.submitToolOutputsAndPoll(
                run.thread_id,
                run.id,
                { tool_outputs: toolOutputsResolved }
            );

        const runResponse = await this.getRunResponse(newRun, run.thread_id);
        return runResponse.usage?.total_tokens || 0;
    }

    public async assistantDo(
        params: IDoParams,
        threadId?: string
    ): Promise<ThreadResponse> {
        const { assistantId, message, headers } = params;
        let thread: IOpenAIThread;
        if (threadId)
            thread = await this.openAiClient.beta.threads.retrieve(threadId);
        else thread = await this.openAiClient.beta.threads.create();

        await this.openAiClient.beta.threads.messages.create(thread.id, {
            role: 'user',
            content: message,
        });
        const run = await this.openAiClient.beta.threads.runs.create(
            thread.id,
            { assistant_id: assistantId }
        );
        const runResponse = await this.getRunResponse(run, thread.id);
        let totalTokens = runResponse.usage?.total_tokens || 0;
        if (runResponse.status === 'requires_action')
            totalTokens = await this.handleRequiresAction(runResponse, headers);

        const messages = await this.getThreadMessages(thread.id);
        const lastMessage = messages[0];
        return {
            lastMessage,
            messages,
            threadId: thread.id,
            totalTokens,
        };
    }

    public async getAssistant(assistantId: string) {
        try {
            const assistant = await this.openAiClient.beta.assistants.retrieve(
                assistantId
            );
            return assistant;
        } catch (error) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Assistant not found');
        }
    }

    public async getThreadMessages(threadId: string) {
        const { data } = await this.openAiClient.beta.threads.messages.list(
            threadId,
            { limit: 100 }
        );
        const messages: LastMessage[] = data?.map((message: any) => ({
            role: message?.role,
            content: message?.content[0]?.text?.value,
            id: message?.id,
        }));
        return messages;
    }

    public async updateAssistant(assistantId: string, fields: UpdateAssistant) {
        return this.openAiClient.beta.assistants.update(assistantId, fields);
    }

    public async deleteAssistant(assistantId: string) {
        await this.openAiClient.beta.assistants.del(assistantId);
    }

    public async upLoadFileToAssistant(
        assistantId: string,
        filePath: string[],
        name: string
    ): Promise<string | null> {
        try {
            const vectorStoreId: string = await this.createVectorStore(
                filePath,
                name
            );

            const updatedAssistant = await this.updateAssistantWithVectorStore(
                assistantId,
                vectorStoreId
            );

            return updatedAssistant;
        } catch (error) {
            throw new ApiError(
                httpStatus.INTERNAL_SERVER_ERROR,
                `An error occurred while upload the file Error:${error}`
            );
        }
    }
}

export default new OpenAI();
