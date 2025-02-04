import OpenAIApi from 'openai';
import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { getFirestore } from 'firebase-admin/firestore';
import { GetChatResponseParams } from './functionCalling.interfaces';
import FunctionCalling from './functionCalling.functions';

class FunctionCallingServices {
    public static async getChatResponse(params: GetChatResponseParams) {
        const { messages, apiKey, chatModel, tools } = params;

        const functionsCall = tools ? { tools, tool_choice: 'auto' } : {};

        const openai = new OpenAIApi({ apiKey });
        const completion = await openai.chat.completions.create({
            model: chatModel,
            messages,
            ...functionsCall,
        } as OpenAIApi.Chat.Completions.ChatCompletionCreateParamsNonStreaming);
        return completion;
    }

    public static async functionCalling(
        params: GetChatResponseParams,
        req: Request,
        res: Response
    ) {
        const { apiKey, chatModel, messages } = params;
        const paramsToSend: GetChatResponseParams = {
            messages,
            apiKey,
            chatModel,
            tools: FunctionCalling.getFunctions(),
        };
        try {
            const response = await FunctionCallingServices.getChatResponse(
                paramsToSend
            );
            const responseMessage = response.choices[0].message;
            const tokens = response.usage?.total_tokens;
            const db = getFirestore();
            const docRef = db.collection('invalidQueries');
            await docRef.add({
                messages: messages![0].content,
                createdAt: new Date(),
            });
            messages!.push(responseMessage);
            if (responseMessage.tool_calls) {
                const availableFunctions = FunctionCalling.availableFunctions();
                const functionName =
                    responseMessage.tool_calls[0].function.name;
                const functionToCall = availableFunctions[functionName];
                const originalRespond = res.respond;
                res.respond = (data: any, status: number) => ({
                    data,
                    status,
                });
                const functionArgs = JSON.parse(
                    responseMessage.tool_calls[0].function.arguments
                );
                const functionResponse = await functionToCall(
                    functionArgs,
                    req,
                    res
                );
                messages?.push({
                    tool_call_id: responseMessage.tool_calls[0].id,
                    role: 'tool',
                    content: JSON.stringify(functionResponse),
                });
                res.respond = originalRespond;
                const secondResponse =
                    await FunctionCallingServices.getChatResponse({
                        messages,
                        apiKey,
                        chatModel,
                    });
                const secondResponseMessage = secondResponse.choices[0].message;
                return res.respond(
                    {
                        response: secondResponseMessage.content,
                        tokens,
                    },
                    httpStatus.OK
                );
            }
            return res.respond(
                { response: responseMessage.content, tokens },
                200
            );
        } catch (error: any) {
            return res.respond(
                {
                    response: `An unexpected error occurred: ${error.message} try a new question.`,
                },
                httpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }
}

export default FunctionCallingServices;
