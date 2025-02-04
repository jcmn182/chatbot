import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { Types } from 'mongoose';
import {
    IUser,
} from '../../../modules/user/user.interfaces';
import UserServices from '../../../modules/user/user.service';
import Firebase from '../../../modules/common/plugins/firebase';

class UserController {
    public static async create(req: Request, res: Response): Promise<void> {
        const { name, email, role, timeZone, password, createAt } = req.body;
        const userId = new Types.ObjectId();
        const user: IUser = {
            _id: userId,
            name,
            email,
            timeZone,
            createAt,
        };
    
          const   createdUser = await UserServices.create(user);

        if (createdUser) {
            await Firebase.createUser({
                uid: userId.toString(),
                email,
                password,
                displayName: name,
            });

        }



        res.status(httpStatus.CREATED).json({
            status: 'success',
            data: createdUser,
        });
    }

    public static async getMe(req: Request, res: Response): Promise<void> {
        const { userId } = req;

        const user = await UserServices.getById(userId);

        res.status(httpStatus.OK).json({
            status: 'success',
            data: user,
        });
    }

    public static async getUserById(
        req: Request,
        res: Response
    ): Promise<void> {
        const { id } = req.params;

        const user = await UserServices.getById(id);

        res.status(httpStatus.OK).json({
            status: 'success',
            data: user,
        });
    }

}

export default UserController;
