import {test as base} from '@playwright/test';
import { RequestHandler } from '../utils/request-handler';

export type MyFixtures = {
  api: RequestHandler;
};


export const test = base.extend<MyFixtures>({
    api: async ({request}, use) => {
        const apiBaseUrl = 'https://conduit-api.bondaracademy.com/api';
        const requestHandler = new RequestHandler(request, apiBaseUrl);
        await use(requestHandler);
    }
});