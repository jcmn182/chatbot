import axios from 'axios';
import config from 'config';

const env = config.get('environment');
const baseURL =
    env === 'PRODUCTION'
        ? ''
        : '';

const connectionAssistant = axios.create({ baseURL });

export default connectionAssistant;
