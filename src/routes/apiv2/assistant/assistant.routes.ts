import { Router } from 'express';
import ChatController from './assistant.controller';
import {
    chatValidation,
    createAssistant,
    uploadFileValidation,
} from '../../../modules/assistant/assistant.validation';
import fileUploadMiddleware from '../../../middlewares/fileUploadMiddleware';

class ChatRoutes {
    public router: Router = Router({ mergeParams: true });

    constructor() {
        this.router.post(
            '/upload',
            uploadFileValidation(),
            fileUploadMiddleware('file'),
            ChatController.uploadFile
        );
        this.router.post(
            '/chat/:id',
            chatValidation(),
            ChatController.chat
        );
        this.router.post(
            '/',
            createAssistant(),
            ChatController.createAssistant
        );
    }
}

export default new ChatRoutes();
