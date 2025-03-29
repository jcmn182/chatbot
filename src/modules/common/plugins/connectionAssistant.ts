import axios from 'axios';
import config from 'config';

const env = config.get('environment');
const baseURL = env === 'PRODUCTION' ? '' : 'http://localhost:3000';

const connectionAssistant = axios.create({ baseURL });

export default connectionAssistant;
