import { test, expect } from '@playwright/test';


const LoginPayload  = {"user":{"email":"prapiuser01@test.com","password":"123456789"}}
const ArticlePayload = {
        "article": {
        "title": "Test Playwright New Article",
        "description": "Automating API end point with New Article using playwright with Typescripts",
        "body": "Test body",
        "tagList": ["QA Skills"]
        }
        }
const UpdateArticlePayload = {
        "article": {
        "title": "Test Automation Playwright New Article has been modified",
        "description": "New Article has been modified using playwright with Typescripts",
        "body": "Scope",
        "tagList": ["QA Skills","API Testing"]
        
    }
}

test('Create,Update and Delete Article', async ({ request }) => {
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

    const createdArticleSlug = await newArticlePayloadJSON.article.slug;
//###########################################################################################
   //###########################################################################################

   //Update the article created

   const updateArticleResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${createdArticleSlug}`,
       {
        data: UpdateArticlePayload,
        headers : {'Authorization': authToken}
       }
       );

    const updateArticleResponseJSON = await updateArticleResponse.json();
    expect(updateArticleResponse.status()).toBe(200);

    expect(updateArticleResponseJSON.article.title).toBe(UpdateArticlePayload.article.title);
    expect(updateArticleResponseJSON.article.description).toBe(UpdateArticlePayload.article.description);
    expect(updateArticleResponseJSON.article.body).toBe(UpdateArticlePayload.article.body);
    
    const newSlugId = await updateArticleResponseJSON.article.slug;

   //###########################################################################################

    //Using GET Request - Validate the article created in the list of articles

    const articles_response = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0',
        {headers : {'Authorization': authToken}}
    );
    const articlesResponseJSON = await articles_response.json();

    expect(articles_response.status()).toBe(200);
    expect(articlesResponseJSON.articles[0].title).toBe(UpdateArticlePayload.article.title);

    const getarticleSlug = await articlesResponseJSON.articles[0].slug;
    console.log(getarticleSlug);
   
  //####################################################################################
   
   //Delete the article created

    const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${getarticleSlug}`,
    {headers : {'Authorization': authToken}}
    );

    expect(deleteArticleResponse.status()).toBe(204);
});        