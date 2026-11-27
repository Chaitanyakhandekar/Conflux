export type LoginServiceReturnType = {
    user: object,
    tokens: {
        accessToken: String,
        refreshToken: String
    }
}

export type ARTokensType = {
    accessToken: string | null,
    refreshToken: string | null
}