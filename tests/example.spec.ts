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
