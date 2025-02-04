import { Types } from 'mongoose';
import httpStatus from 'http-status';
import {
    IAssistant,
    IChatParams,
    INewFile,
    ThreadResponse,
} from './assistant.interface';
import openAI from '../common/plugins/openai/openAI';
import { ApiError } from '../errors';
import Assistant from './assistant.model';
import UserServices from '../user/user.service';
import { IClientData } from '../assistant/assistant.interface';

class AssistantServices {
    public static async getAssistant(id: Types.ObjectId) {
        const assistant = await Assistant.findOne({ _id: id });
        if (!assistant) {
            throw new ApiError(
                httpStatus.NOT_FOUND,
                'Assistant not found'
            );
        }
        return assistant;
    }

    public static async createAssistant(
        user_id: Types.ObjectId,
        name: string,
    ): Promise<any> {
           
            const assistant = await openAI.createAssistant(user_id, name);
             const newAssistant = {
                userId: new Types.ObjectId(user_id),
                name: name,
                assistantId: assistant.id,}

        const assistantCreated = await Assistant.create(newAssistant);

        return assistantCreated;
    }

    public static async chat(params: IChatParams) {
        const { assistant, message, threadId, headers } = params;
        const { assistantId, threads } = assistant;
        const existThread = threads!.find(
            (thread) => thread?.threadId === threadId
        );

        const doParams = { assistantId, message, headers };
        if (threadId && existThread)
            return openAI.assistantDo(doParams, threadId);

        const response = await openAI.assistantDo(doParams);
        await this.saveThread(params, response);
        return response;
    }

    static async saveThread(params: IChatParams, thread: ThreadResponse) {
        const { assistant } = params;
        const { threadId, lastMessage } = thread;
        const { threads } = assistant;
        const newThread = {
            threadId,
            text: lastMessage.content,
            createAt: new Date(),
        };
        threads!.push(newThread);
        await Assistant.updateOne(
            { assistantId: assistant.assistantId },
            { $set: { threads } }
        );

        return threads;
    }

    static async saveTokens(userId: Types.ObjectId, tokens: number) {
        const user = await UserServices.getById(userId);
        
        user!.stats!.tokenUsage += tokens;

        await user!.save();
    }

    static async saveFileNames(userId: Types.ObjectId, id: Types.ObjectId, files: string[]) {
        const assistant = await Assistant.updateOne(
            { _id: id, userId },
            { $set: { files } }
        );

        return assistant;
    }

    static async upLoadFileToAssistant(
        newFile: INewFile
    ) {
        const { userId, filePath, fileNames, id } = newFile;
        const assistant: IAssistant | null =
            await this.getAssistant(id);
        await this.saveFileNames(userId, id, fileNames);
        const file: string | null = await openAI.upLoadFileToAssistant(
            assistant.assistantId,
            filePath,
            assistant.name
        );
        return file;
    }

    public static async storeClientsData(
        assistantId: Types.ObjectId,
        clientData: IClientData
    ) {
       const assistant = await Assistant.findOne({ _id: assistantId });
       if (!assistant) {
        throw new Error('Assistant not found');
        
    }
    assistant.clients!.push(clientData);
    await assistant.save();
    }
}
export default AssistantServices;
