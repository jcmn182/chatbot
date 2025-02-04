import { body } from 'express-validator';
import { ModelTypes } from './functionCalling.interfaces';
import createValidation from '../common/plugins/createValidator';

function functionCallingValidation() {
    return createValidation([
        body('message')
            .exists()
            .withMessage('message is required')
            .isString()
            .withMessage('message must be a string')
            .isLength({ min: 2 })
            .withMessage('message must be at least 2 characters long'),
        body('model')
            .default(ModelTypes.gpt35Turbo)
            .isString()
            .isIn(Object.values(ModelTypes))
            .withMessage('model must be a valid model'),
    ]);
}

export default functionCallingValidation;
