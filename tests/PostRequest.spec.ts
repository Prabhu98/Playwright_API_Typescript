import { test, expect } from '@playwright/test';


const LoginPayload  = {"user":{"email":"prapiuser01@test.com","password":"123456789"}}
const ArticlePayload = {
        "article": {
        "title": "Test Playwright4",
        "description": "Automating API end point using playwright with Typescripts",
        "body": "Test body",
        "tagList": []
        }
        }

test('Create Article', async ({ request }) => {
   const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login',
          {data: LoginPayload }
   );
   const tokenResponseJSON = await tokenResponse.json();
   console.log(tokenResponseJSON);
   const authToken = 'Token ' + tokenResponseJSON.user.token;

   //create article

   const newArticlePayload = await request.post('https://conduit-api.bondaracademy.com/api/articles/',
    {
        data: ArticlePayload,
        headers : {'Authorization': authToken}
    }
   );

    const newArticlePayloadJSON = await newArticlePayload.json();
    console.log(newArticlePayloadJSON);
    expect(newArticlePayload.status()).toBe(201);

    expect(newArticlePayloadJSON.article.title).toBe(ArticlePayload.article.title);
    expect(newArticlePayloadJSON.article.description).toBe(ArticlePayload.article.description);
    expect(newArticlePayloadJSON.article.body).toBe(ArticlePayload.article.body);


    //Using GET Request - Validate the article created in the list of articles

    const articles_response = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0',
        {headers : {'Authorization': authToken}}
    );
    const articlesResponseJSON = await articles_response.json();

    expect(articles_response.status()).toBe(200);
    expect(articlesResponseJSON.articles[0].title).toBe(ArticlePayload.article.title);

    const articleSlug = await newArticlePayloadJSON.article.slug;

   //Delete the article created

    const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
    {headers : {'Authorization': authToken}}
    );

    expect(deleteArticleResponse.status()).toBe(204);
   

   
});