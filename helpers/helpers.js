// Convert long text or descriptions into excerpts. Length is equal to the number of sentences to return.
export const getExcerpt = (content, length = 2) => content.split('.').slice(0, length).join('.') + '.'
