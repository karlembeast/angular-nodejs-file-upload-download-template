import { environment } from "src/environments/environment";

const BASE_URL = environment.apiBaseUrl;

export const GET_FILE_LIST_URL = BASE_URL + '/getFileList';
export const DOWNLOAD_URL = BASE_URL + '/download';
export const UPLOAD_URL = BASE_URL + '/upload';