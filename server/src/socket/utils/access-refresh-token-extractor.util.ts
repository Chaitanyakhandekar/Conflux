import { ARTokensType } from "../../types/auth.type.ts";
import { parse } from "cookie"

/**
 * @description Util Function to parse Access and refresh tokens from raw cookie String
 * @param cookie : String
 * @returns accessToken and refreshToken inside object
 */
export const extractAccessRefreshTokens = (cookie: string): ARTokensType => {
    let tokens = parse(cookie)
    return {
        accessToken: tokens.accessToken || null,
        refreshToken: tokens.refreshToken || null
    };
}