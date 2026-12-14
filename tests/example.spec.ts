import { test, expect } from '@playwright/test';

test('Get Test Tags', async ({ request }) => {
  const tagsResponse = await request.get('https://conduit-api.bondaracademy.com/api/tags')
  const tagsResponseJSON = await tagsResponse.json()

  expect(tagsResponse.status()).toEqual(200)
  expect(tagsResponseJSON.tags[0]).toEqual('Test')
  expect(tagsResponseJSON.tags.length).toBeLessThanOrEqual(10)
  // console.log(tagsResponseJSON)
});


test('Get All Articles', async({ request}) => {
  const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0')
  const articlesREsponseJSON = await articlesResponse.json()

  expect(articlesResponse.status()).toEqual(200)
  expect(articlesREsponseJSON.articles.length).toBeLessThanOrEqual(10)
  expect(articlesREsponseJSON.articlesCount).toEqual(10)
  // console.log(articlesREsponseJSON)
})


test('Create and Delete Article', async({request}) => {
  const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {"user":{"email":"aleksandar.trmcic@gmail.com","password":"036371358"}}
  })

  const tokenResponseJSON = await tokenResponse.json()
  const authToken = 'Token ' + tokenResponseJSON.user.token
  // console.log(authToken)

  const newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: {
       "article": {
        "title": "Test NEW",
        "description": "Test description",
        "body": "Test body",
        "tagList": []
     }
    }, 
    headers: {
      Authorization: authToken
    }
  })

  const newArticleResponseJSON = await newArticleResponse.json()
  
  expect(newArticleResponse.status()).toBe(201)
  expect(newArticleResponseJSON.article.title).toEqual('Test NEW')

  const slugID = newArticleResponseJSON.article.slug

  const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', {
    headers: {
      Authorization: authToken
    }
  })
  const articlesREsponseJSON = await articlesResponse.json()

  expect(newArticleResponse.status()).toBe(201)
  expect(articlesREsponseJSON.articles[0].title).toEqual('Test NEW')

  const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`, {
    headers: {
      Authorization: authToken
    }
  })

  expect(deleteArticleResponse.status()).toBe(204)

})


test('Create, Update and Delete Article', async({request}) => {
  const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {"user":{"email":"aleksandar.trmcic@gmail.com","password":"036371358"}}
  })

  const tokenResponseJSON = await tokenResponse.json()
  const authToken = 'Token ' + tokenResponseJSON.user.token
  // console.log(authToken)

  const newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: {
       "article": {
        "title": "Test NEW Article",
        "description": "Test description",
        "body": "Test body",
        "tagList": []
     }
    }, 
    headers: {
      Authorization: authToken
    }
  })

  const newArticleResponseJSON = await newArticleResponse.json()
  
  expect(newArticleResponse.status()).toBe(201)
  expect(newArticleResponseJSON.article.title).toEqual('Test NEW Article')

  const slugID = newArticleResponseJSON.article.slug

  const updateArticleResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`,{
    data: {
       "article": {
        "title": "Test NEW Article Modified",
        "description": "Test description",
        "body": "Test body",
        "tagList": []
     }
    }, 
    headers: {
      Authorization: authToken
    }
  })
  const updateArticleResponseJSON = await updateArticleResponse.json()

  expect(updateArticleResponse.status()).toBe(200)
  expect(updateArticleResponseJSON.article.title).toEqual('Test NEW Article Modified')


  const newSlugId = updateArticleResponseJSON.article.slug

  const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', {
    headers: {
      Authorization: authToken
    }
  })
  const articlesREsponseJSON = await articlesResponse.json()

  expect(newArticleResponse.status()).toBe(201)
  expect(articlesREsponseJSON.articles[0].title).toEqual('Test NEW Article Modified')

  const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${newSlugId}`, {
    headers: {
      Authorization: authToken
    }
  })

  expect(deleteArticleResponse.status()).toBe(204)

})
