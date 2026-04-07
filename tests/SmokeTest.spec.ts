import{test} from '../utils/fixtures';

import { expect } from '@playwright/test';
import {allure} from 'allure-playwright';

const LoginPayload  = {"user":{"email":"prapiuser01@test.com","password":"123456789"}}
const ArticlePayload = {
        "article": {
        "title": "Test Playwright4",
        "description": "Automating API end point using playwright with Typescripts",
        "body": "Test body",
        "tagList": []
        }
        }
let authToken: string;

test.beforeAll('run before all tests', async ({api}) => {
   console.log('This will run before all tests');

   const tokenResponse = await api
      .path('/users/login')
      .body(LoginPayload)
      .postRequest(200);
    await allure.attachment('Login Request Payload', JSON.stringify(LoginPayload,null,2), 'application/json');
    await allure.attachment('Login Response', JSON.stringify(await tokenResponse.json(),null,2), 'application/json');
    authToken = 'Token ' + (await tokenResponse.json()).user.token;
});

test('Get Articles', async ({ api }) => {

  await allure.epic('Articles');
  await allure.feature('Retrieve Articles');
  await allure.story('Get articles with pagination');
  await allure.description('Verify getting articles with limit and offset parameters');

  
  const response = await api
     .path('/articles')
     .params({limit: 10, offset: 0})
     .getRequest(200);
    allure.step('Endpoint: Get /api/articles',async () => {
      await allure.attachment('Response', JSON.stringify(await response.json(), null, 2), 'application/json');
    });
    const getresponseJSON = await response.json();
    console.log(getresponseJSON);

    expect(getresponseJSON.articles.length).toBe(10);
    expect(getresponseJSON.articles.length).toBeLessThanOrEqual(10);
     
     
     
});

test('Get Test Tags', async ({ api }) => {
  await allure.epic('Tags');
  await allure.feature('Retrieve Tags');

  const getTestTags = await api
     .path('/tags')
     .getRequest(200);

  await allure.step('Endpoint: GET /api/tags', async () => {
    await allure.attachment(
      'getTestTags', 
      JSON.stringify(await getTestTags.json(), null, 2), 'application/json'
    );
  });

  const getresponseJSON = await getTestTags.json();
  console.log(getresponseJSON);
  expect(getresponseJSON.tags[0]).toBe('Test');
  expect(getresponseJSON.tags.length).toBeLessThanOrEqual(10);
});



test('Create and Delete Article', async ({ api }) => {
  await allure.epic('Articles');
  await allure.feature('CRUD Operations');
  await allure.story('Create and delete article');

  await allure.step('POST /api/articles - Create Article', async () => {
    const response = await api
     .path('/articles')
      .headers({'Authorization': authToken})
      .body(ArticlePayload)
     .postRequest(201);
    
     await allure.attachment(
      'Create Request Payload',
       JSON.stringify(ArticlePayload, null, 2), 'application/json'
      ); 
    const postresponseJSON = await response.json();
    console.log(postresponseJSON);
    await allure.attachment(
      'Create Article Response', JSON.stringify(postresponseJSON, null, 2), 'application/json'
    );
    expect(postresponseJSON.article.title).toBe(ArticlePayload.article.title);
    expect(postresponseJSON.article.description).toBe(ArticlePayload.article.description);
    expect(postresponseJSON.article.body).toBe(ArticlePayload.article.body);
    const articleSlug = postresponseJSON.article.slug;

    await allure.attachment(
      'Delete Request Path',
       `/articles/${articleSlug}`, 'text/plain'
      );

    const deleteResponse = await api
    .path(`/articles/${articleSlug}`)
    .headers({'Authorization': authToken})
    .deleteRequest(204);

    await allure.attachment(
      'Delete Status Code', '204', 'text/plain'
    );
  });

  });
  

    
