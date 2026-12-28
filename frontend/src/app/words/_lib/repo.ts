// Where this site's source lives, for citing commits and files.
export const REPO_URL = 'https://github.com/degstn/degstn.com-v1'

export const commitUrl = (sha: string) => `${REPO_URL}/commit/${sha}`

// A file as it was at a given commit.
export const fileUrl = (sha: string, path: string) => `${REPO_URL}/blob/${sha}/${path}`
