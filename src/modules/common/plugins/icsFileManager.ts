import {
    S3Client,
    PutObjectCommand,
    PutObjectCommandInput,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import fs from 'fs';

const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
});

class IcsFileManager {
    static async uploadFile(
        filePath: string,
        key: string,
        expiresInSeconds = 300
    ): Promise<string> {
        const fileContent = fs.readFileSync(filePath);

        const putObjectParams: PutObjectCommandInput = {
            Bucket: process.env.BUCKET_NAME,
            Key: key,
            Body: fileContent,
            ContentType: 'text/calendar',
        };

        const command = new PutObjectCommand(putObjectParams);
        await s3.send(command);

        const presignedUrl = await getSignedUrl(s3, command, {
            expiresIn: expiresInSeconds,
        });

        return presignedUrl;
    }
}

export default IcsFileManager;
