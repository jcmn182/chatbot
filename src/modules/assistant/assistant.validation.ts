import { param, body } from 'express-validator';
import createValidation from '../common/plugins/createValidator';

export function chatValidation() {
    return createValidation([
        body('message')
            .isString()
            .withMessage('message must be a string')
            .notEmpty()
            .withMessage('message is required'),
        body('threadId')
            .optional()
            .isString()
            .withMessage('threadId must be a string'),
    ]);
}

export function getThreadMessagesValidation() {
    return createValidation([
        param('threadId').isString().withMessage('threadId must be a string'),
    ]);
}

export function createAssistant() {
    return createValidation([
        body('name')
            .isString()
            .withMessage('name must be a string'),
    ]);
}

export function uploadFileValidation() {
    return createValidation([
        body('id')
            .isMongoId()
            .withMessage('id must be a valid id')
            .notEmpty()
            .withMessage('id is required'),
    ]);
}
