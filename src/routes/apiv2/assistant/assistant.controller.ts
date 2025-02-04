import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { Types } from 'mongoose';
import fs from 'fs';
import AssistantServices from '../../../modules/assistant/assistant.service';
import openAI from '../../../modules/common/plugins/openai/openAI';
import { ApiError } from '../../../modules/errors';
import {
    IChatParams,
    INewFile,
    SUPPORTED_FILE_TYPES,
} from '../../../modules/assistant/assistant.interface';
import { File } from '../../../@types/express';

class AssistantController {
    static async chat(req: Request, res: Response) {
       const { message, threadId } = req.body;
        const { userId } = req;
        const id: Types.ObjectId = new Types.ObjectId(req.params.id);

        const assistant = await AssistantServices.getAssistant(
            id
        );
       const { authorization, userauthorization } = req.headers as any;
        const headers = { authorization, userauthorization, userId };
        const chatParams: IChatParams = {
            userId,
            assistant: assistant as any,
            message,
            threadId,
            headers,
        };
        const response = await AssistantServices.chat(
            chatParams,
        );
        await AssistantServices.saveTokens(userId, response.totalTokens);

        res.respond({ response }, httpStatus.OK);
    }

    static async createAssistant(req: Request, res: Response) {
        const { userId } = req ;
        const { name } = req.body;

        const assistantCreated = await AssistantServices.createAssistant(
            userId,
            name
        );
        const newAssistant = await openAI.getAssistant(assistantCreated.assistantId);
        res.respond({ newAssistant }, httpStatus.OK);
    }

    static async uploadFile(req: Request, res: Response) {

        const { userId } = req;

        const files = Array.isArray(req.files!.file)
            ? req.files!.file
            : ([req.files!.file] as unknown as File[]);

        const id: Types.ObjectId = new Types.ObjectId(req.body.id);

        const filePaths: string[] = await Promise.all(
            files.map(async (file) => {
                const extension = SUPPORTED_FILE_TYPES[file.mimetype];
                const filePath = `${file.tempFilePath}${extension}`;
                await fs.promises.rename(file.tempFilePath, filePath);
                return filePath;
            })
        );

        const fileNames = files!.map((file) => file.name.split('.')[0]);

        const newFile: INewFile = {
            userId,
            filePath: filePaths,
            fileNames,
            id,
        }

        const assistantUpdated = await AssistantServices.upLoadFileToAssistant(
            newFile
        );

        res.respond(
            {
                message: `File uploaded successfully  assistant ${assistantUpdated} was update`,
            },
            httpStatus.OK
        );
    }
}

export default AssistantController;
