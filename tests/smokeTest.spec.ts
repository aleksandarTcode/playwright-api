import { expect } from '../utils/custom-expect';
import { test } from '../utils/fixtures';

let authToken: string

test.beforeAll('run before all', async({ api }) => {
    const tokenResponse = await api
        .path('/users/login')
        .body({"user":{"email":"aleksandar.trmcic@gmail.com","password":"036371358"}})
        .postRequest(200)
  authToken = 'Token ' + tokenResponse.user.token

})

test('Get Articles', async({ api }) => {    

    const response = await api
        .path('/articles')
        .params({limit:10, offset:0})
        .getRequest(200)

    expect(response.articles.length).shouldBeLessThanOrEqual(10)
    expect(response.articlesCount).shouldEqual(10)
    
})

test('Get Test Tags', async({ api }) => {
    const response = await api
        .path('/tags')
        .getRequest(200)

    expect(response.tags[0]).shouldEqual('Test')
    expect(response.tags.length).toBeLessThanOrEqual(10)
})

test('Create and Delete Article', async({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .headers({Authorization: authToken})
        .body({
            "article": {
                "title": "Test NEW",
                "description": "Test description",
                "body": "Test body",
                "tagList": []
            }
        })
        .postRequest(201)
    expect(createArticleResponse.article.title).shouldEqual('Test NEW')
    const slugID = createArticleResponse.article.slug

    const articlesResponse = await api
        .path('/articles')
        .headers({Authorization: authToken})
        .params({limit:10, offset:0})
        .getRequest(200)
    expect(articlesResponse.articles[0].title).shouldEqual('Test NEW')

    await api
        .path(`/articles/${slugID}`)
        .headers({Authorization: authToken})
        .deleteRequest(204)

    const articlesResponseNew = await api
        .path('/articles')
        .headers({Authorization: authToken})
        .params({limit:10, offset:0})
        .getRequest(200)
    expect(articlesResponseNew.articles[0].title).not.shouldEqual('Test NEW')
})

test('Create, Update and Delete Article', async({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .headers({Authorization: authToken})
        .body({
            "article": {
                "title": "Test NEW",
                "description": "Test description",
                "body": "Test body",
                "tagList": []
            }
        })
        .postRequest(201)
    expect(createArticleResponse.article.title).shouldEqual('Test NEW')
    const slugID = createArticleResponse.article.slug

    const updateArticleResponse = await api
        .path(`/articles/${slugID}`)
        .headers({Authorization: authToken})
        .body({
            "article": {
                "title": "Test NEW Modified",
                "description": "Test description",
                "body": "Test body",
                "tagList": []
            }
        })
        .putRequest(200)

    expect(updateArticleResponse.article.title).shouldEqual('Test NEW Modified')
    const newSlugId = updateArticleResponse.article.slug


    const articlesResponse = await api
        .path('/articles')
        .headers({Authorization: authToken})
        .params({limit:10, offset:0})
        .getRequest(200)
    expect(articlesResponse.articles[0].title).shouldEqual('Test NEW Modified')

    await api
        .path(`/articles/${newSlugId}`)
        .headers({Authorization: authToken})
        .deleteRequest(204)

    const articlesResponseNew = await api
        .path('/articles')
        .headers({Authorization: authToken})
        .params({limit:10, offset:0})
        .getRequest(200)
    expect(articlesResponseNew.articles[0].title).not.shouldEqual('Test NEW Modified')
})