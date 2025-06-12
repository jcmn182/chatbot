import { Schema, Types, Document, Model } from 'mongoose';

import { app } from '../db.module';
import { IAssistant } from './assistant.interface';

interface IAssistantDocument extends IAssistant, Document {
    _id: Types.ObjectId;
}

const AssistantSchema: Schema = new Schema({
    name: { type: String, required: true },
    files: { type: [String], required: false, default: [] },
    userId: { type: Types.ObjectId, required: true },
    assistantId: { type: String, required: true },
    threads: { type: Array, required: false, default: [] },
    clients: { type: Array, required: false, default: [] },
});

const Assistant: Model<IAssistantDocument> = app.model<IAssistantDocument>(
    'assistant',
    AssistantSchema
);

export default Assistant;
