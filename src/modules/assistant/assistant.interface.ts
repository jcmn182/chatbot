import { Types } from 'mongoose';
import OpenAI from 'openai';

export const ASSISTANT_INSTRUCTIONS =
    'Eres un asistente experto en la atencion al cliente y ventas el sabras reconocer las necesidades del cliente y sus emociones para lograr el objetivo el cual es bien o cerrar una venta o lograr una cita y toda la informacion necesaria se encontrara en los archivos dados y que siempre que se le haga una pregunta debe analizar bien cada documento dado para dar una respuesta estos documentos pueden contener pasos, instrucciones, descripciones y links a otros articuolos, debes ser capas de reconocer lo que se el cliente necesita y/o pregunta para que respondas con la informacion correcta y congruente de acuerdo a las peticiones del cliente, si en primera instancia no encuentras una respuesta en ningun documento dado vuelve analizar cada documento dado 3 veces antes de responder que no tienes respuesta a la pregunta asegurate que la respuesta dada este relacionada con el documento si es necesario apoyate del nombre del documento';

export const SUPPORTED_FILE_TYPES: { [key: string]: string } = {
    'application/pdf': '.pdf',
    'application/msword': '.doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        '.docx',
};

export interface IAssistant {
    files?: string[];
    userId: Types.ObjectId;
    name: string;
    assistantId: string;
    threads?: IThread[];
    clients?: IClientData[];
}
export interface IThread {
    threadId: string;
    text: string;
    createAt: Date;
}

export interface IChatParams {
    userId: Types.ObjectId;
    assistant: IAssistant;
    message: string;
    headers: IHeaders;
    threadId?: string;
}

export interface IHeaders {
    [key: string]: string;
}

export interface IDoParams {
    assistantId: string;
    message: string;
    headers: IHeaders;
}

export interface UpdateAssistant {
    instructions?: string;
    temperature?: number;
    top_p?: number;
}

export interface ThreadResponse {
    lastMessage: LastMessage;
    messages: LastMessage[];
    threadId: string;
    totalTokens: number;
}
export interface LastMessage {
    role: string;
    content: string;
    id: string;
}

export interface INewFile {
    userId: Types.ObjectId;
    filePath: string[];
    fileNames: string[];
}

export interface IClientData {
    name: string;
    email: string;
}

export interface IOpenAIRun extends OpenAI.Beta.Threads.Runs.Run {}
export interface IOpenAIThread extends OpenAI.Beta.Threads.Thread {}
