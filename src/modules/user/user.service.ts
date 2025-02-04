import { Types } from 'mongoose';
import httpStatus from 'http-status';
import User from './user.model';
import {
    UpdateUserBody,
    IUser,
} from './user.interfaces';
import ApiError from '../errors/ApiError';
import { IUserDocument } from './user.model';

class UserServices {
    public static async getById(
        userId: Types.ObjectId | string
    ): Promise<IUserDocument | null> {
        const user = await User.findById(userId);
        if (!user) {
            throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
        }
        return user;
    }

    public static async create(user: IUser): Promise<IUser> {
        const { email } = user;
        const existingUser = await User.findOne({
             email ,
        });
        if (existingUser) {
            throw new ApiError(
                httpStatus.CONFLICT,
                'User already exists with this email'
            );
        }
        const createdUser = await User.create(user);

        return createdUser;
    }

    public static async update(
        userId: Types.ObjectId | string,
        user: UpdateUserBody
    ): Promise<IUser> {
        const updatedUser = await User.findByIdAndUpdate(userId, user, {
            new: true,
        });
        if (!updatedUser) {
            throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
        }
        return updatedUser;
    }
}

export default UserServices;
