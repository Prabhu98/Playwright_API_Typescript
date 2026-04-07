import { APIRequestContext, expect } from "@playwright/test";

export class RequestHandler {

    // This class is responsible for handling incoming HTTP requests and extracting relevant information such as URL, path, parameters, headers, and body.
    
    private request: APIRequestContext;
    private baseUrl: string = ''; 
    private defaulBaseUrl: string = 'https://conduit-api.bondaracademy.com/api';
    private apiPath: string = '';
    private queryParams: object = {};
    private apiHeaders: Record<string, string> = {};
    private apiBody: object = {};


    constructor(request: APIRequestContext,apiBaseUrl: string){
        this.request = request;
        this.defaulBaseUrl = apiBaseUrl;
    }
    
    url(url: string){
        this.baseUrl = url;
        return this;

    }

    path(path: string){
        this.apiPath = path;
        return this;
    }

    params(params: object){
        this.queryParams = params;
        return this;
    }

    headers(headers: Record<string, string>){
        this.apiHeaders = headers;
        return this;
    }


    body(body: object){
        this.apiBody = body;
        return this;
    }

    async getRequest(statusCode: number){
        const url = this.getUrl();
        const response = await this.request.get(url, {
            headers: this.apiHeaders
        });
        const responseJSON = await response.json();
        expect(response.status()).toBe(statusCode);
        return response;
    }

    async postRequest(statusCode: number){
        const url = this.getUrl();
        const response = await this.request.post(url, {
            headers: this.apiHeaders,
            data: this.apiBody
        });
        const responseJSON = await response.json();
        expect(response.status()).toBe(statusCode);
        return response;
    }

    async putRequest(statusCode: number){
        const url = this.getUrl();
        const response = await this.request.put(url, {
            headers: this.apiHeaders,
            data: this.apiBody
        });
        const responseJSON = await response.json();
        expect(response.status()).toBe(statusCode);
        return response;
    }

      async deleteRequest(statusCode: number){
        const url = this.getUrl();
        const response = await this.request.delete(url, {
            headers: this.apiHeaders,
        });
      
        expect(response.status()).toBe(statusCode);
       
    }



    private getUrl(){
        const url = new URL(`${this.baseUrl || this.defaulBaseUrl}${this.apiPath}`);
        for(const [key, value] of Object.entries(this.queryParams)){
            url.searchParams.append(key, value);
        }
        return url.toString();
    }

}