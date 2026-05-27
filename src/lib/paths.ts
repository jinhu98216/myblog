import { BASE_PATH } from "./config"

export function getIndexUrl() {
  return `${BASE_PATH}/data/index.json`
}

export function getArchiveUrl(page: number) {
  return `${BASE_PATH}/data/archive/${page}.json`
}

export function getTagUrl(tag: string) {
  return `${BASE_PATH}/data/tags/${tag}.json`
}

export function getPostUrl(slug: string) {
  return `${BASE_PATH}/data/posts/${slug}.json`
}

export function getSearchIndexUrl() {
  return `${BASE_PATH}/data/search-index.json`
}

export function getPageUrl(slug: string) {
  return `${BASE_PATH}/data/pages/${slug}.json`
}
