(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,425498,578795, 
635294, 
30667, 
616385, 
((__turbopack_context__) => {
"use strict";

// MERGED MODULE: [project]/node_modules/ai/dist/default-stop-condition-D1GsWbdv.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__247167__ = /*#__PURE__*/ __turbopack_context__.i(247167);
// MERGED MODULE: [project]/node_modules/@ai-sdk/gateway/dist/index.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__467034__ = /*#__PURE__*/ __turbopack_context__.i(467034);
var __TURBOPACK__imported__module__122199__ = __turbopack_context__.i(122199);
var __TURBOPACK__imported__module__915090__ = __turbopack_context__.i(915090);
var __TURBOPACK__imported__module__721833__ = __turbopack_context__.i(721833);
var __TURBOPACK__imported__module__318447__ = __turbopack_context__.i(318447);
var __TURBOPACK__imported__module__525527__ = __turbopack_context__.i(525527);
var __TURBOPACK__imported__module__545323__ = __turbopack_context__.i(545323);
var __TURBOPACK__imported__module__843808__ = __turbopack_context__.i(843808);
var __TURBOPACK__imported__module__302011__ = __turbopack_context__.i(302011);
var __TURBOPACK__imported__module__980002__ = __turbopack_context__.i(980002);
// MERGED MODULE: [project]/node_modules/zod/v4/core/api.js [app-client] (ecmascript) <export _gte as minimum>
;
var __TURBOPACK__imported__module__650215__ = __turbopack_context__.i(650215);
var __TURBOPACK__imported__module__650215__ = __TURBOPACK__imported__module__650215__;
var __TURBOPACK__imported__module__725150__ = __turbopack_context__.i(725150);
;
;
;
;
//#region src/gateway-realtime-auth.ts
/**
* Shared WebSocket subprotocol contract for AI Gateway realtime, streaming
* transcription, and streaming speech auth.
*
* The browser `WebSocket` API cannot set request headers, so the Gateway auth
* (bearer) token is carried through the `Sec-WebSocket-Protocol` handshake
* instead of an `Authorization` header — the same workaround OpenAI uses for
* `openai-insecure-api-key.<token>`.
*
* This module is the single source of truth for that contract so the client and
* the Gateway server can't drift: the client encodes values with
* `getGatewayRealtimeProtocols` / `getGatewayTranscriptionProtocols` /
* `getGatewaySpeechProtocols`, and the
* Gateway server decodes them with `getGatewayRealtimeAuthToken` /
* `getGatewayRealtimeTeamIdOrSlug`.
*
* WebSocket subprotocol values must fit the RFC token grammar. The auth token is
* sent as-is, so callers must use tokens that are valid subprotocol tokens; the
* optional team scope is base64url-encoded by this module. Keep the complete
* `Sec-WebSocket-Protocol` header compact (target under an 8 KiB safe header
* budget) because intermediaries may reject large upgrade headers.
*/ /**
* Marker subprotocol offered on every realtime handshake so the Gateway can
* echo a negotiated subprotocol on the 101 response (some clients require the
* server to select one of the offered subprotocols).
*/ const GATEWAY_REALTIME_SUBPROTOCOL = "ai-gateway-realtime.v1";
/**
* Marker subprotocol for streaming transcription handshakes (same negotiation
* purpose as `GATEWAY_REALTIME_SUBPROTOCOL`).
*/ const GATEWAY_TRANSCRIPTION_SUBPROTOCOL = "ai-gateway-transcription.v1";
/**
* Marker subprotocol for streaming speech handshakes (same negotiation
* purpose as `GATEWAY_REALTIME_SUBPROTOCOL`).
*/ const GATEWAY_SPEECH_SUBPROTOCOL = "ai-gateway-speech.v1";
/** Subprotocol prefix that carries the Gateway auth (bearer) token. */ const GATEWAY_AUTH_SUBPROTOCOL_PREFIX = "ai-gateway-auth.";
/** Subprotocol prefix that carries optional Vercel team scoping. */ const GATEWAY_TEAM_SUBPROTOCOL_PREFIX = "ai-gateway-team.";
/**
* Client-side: build the WebSocket subprotocols that carry `token` to the
* Gateway. Pass the result as the second argument to `new WebSocket(url, ...)`.
*/ function getGatewayRealtimeProtocols(token, options) {
    return buildGatewayProtocols(GATEWAY_REALTIME_SUBPROTOCOL, token, options);
}
/**
* Client-side: `getGatewayRealtimeProtocols`, but with the streaming
* transcription marker subprotocol.
*/ function getGatewayTranscriptionProtocols(token, options) {
    return buildGatewayProtocols(GATEWAY_TRANSCRIPTION_SUBPROTOCOL, token, options);
}
/**
* Client-side: `getGatewayRealtimeProtocols`, but with the streaming speech
* marker subprotocol.
*/ function getGatewaySpeechProtocols(token, options) {
    return buildGatewayProtocols(GATEWAY_SPEECH_SUBPROTOCOL, token, options);
}
function buildGatewayProtocols(marker, token, options) {
    const protocols = [
        marker,
        `${GATEWAY_AUTH_SUBPROTOCOL_PREFIX}${token}`
    ];
    if (options?.teamIdOrSlug) protocols.push(`${GATEWAY_TEAM_SUBPROTOCOL_PREFIX}${encodeSubprotocolValue(options.teamIdOrSlug)}`);
    return protocols;
}
/**
* Server-side: extract the Gateway auth (bearer) token from a
* `Sec-WebSocket-Protocol` header value, or `undefined` when it is absent or
* empty. The Gateway upgrade handler turns this into an
* `Authorization: Bearer <token>` before its normal auth path.
*
* Accepts the raw header value (subprotocols are comma-separated and may carry
* surrounding whitespace).
*/ function getGatewayRealtimeAuthToken(secWebSocketProtocol) {
    return findProtocol(secWebSocketProtocol, "ai-gateway-auth.")?.slice(16) || void 0;
}
/**
* Server-side: extract the optional Vercel team ID or slug from the
* `Sec-WebSocket-Protocol` header value. Team scoping is base64url-encoded so
* arbitrary team slugs stay within the WebSocket subprotocol token grammar.
*/ function getGatewayRealtimeTeamIdOrSlug(secWebSocketProtocol) {
    const encoded = findProtocol(secWebSocketProtocol, GATEWAY_TEAM_SUBPROTOCOL_PREFIX)?.slice(16);
    if (!encoded) return void 0;
    try {
        return decodeSubprotocolValue(encoded) || void 0;
    } catch  {
        return;
    }
}
function findProtocol(secWebSocketProtocol, prefix) {
    return secWebSocketProtocol?.split(",").map((protocol)=>protocol.trim()).find((protocol)=>protocol.startsWith(prefix));
}
function encodeSubprotocolValue(value) {
    const bytes = new TextEncoder().encode(value);
    let binary = "";
    for (const byte of bytes)binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/u, "");
}
function decodeSubprotocolValue(value) {
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const padding = "=".repeat((4 - base64.length % 4) % 4);
    const binary = atob(`${base64}${padding}`);
    const bytes = Uint8Array.from(binary, (char)=>char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
}
//#endregion
//#region src/zod.ts
const z = {
    any: __TURBOPACK__imported__module__318447__["b"],
    array: __TURBOPACK__imported__module__318447__["k"],
    boolean: __TURBOPACK__imported__module__318447__["g"],
    catchall: __TURBOPACK__imported__module__318447__["R"],
    describe,
    discriminatedUnion: __TURBOPACK__imported__module__318447__["X"],
    enum: __TURBOPACK__imported__module__318447__["Q"],
    extend: __TURBOPACK__imported__module__318447__["Y"],
    instanceof: __TURBOPACK__imported__module__318447__["D"],
    int: __TURBOPACK__imported__module__318447__["V"],
    json: __TURBOPACK__imported__module__318447__["y"],
    length: __TURBOPACK__imported__module__545323__["f"],
    literal: __TURBOPACK__imported__module__318447__["u"],
    maxLength: __TURBOPACK__imported__module__843808__["f"],
    maximum: __TURBOPACK__imported__module__302011__["f"],
    minLength: __TURBOPACK__imported__module__980002__["f"],
    minimum: __TURBOPACK__imported__module__650215__["_gte"],
    never: __TURBOPACK__imported__module__318447__["p"],
    nullable: __TURBOPACK__imported__module__318447__["Z"],
    nullish: __TURBOPACK__imported__module__318447__["q"],
    number: __TURBOPACK__imported__module__318447__["H"],
    object: __TURBOPACK__imported__module__318447__["t"],
    optional: __TURBOPACK__imported__module__318447__["a"],
    pipe: __TURBOPACK__imported__module__318447__["z"],
    record: __TURBOPACK__imported__module__318447__["S"],
    refine: __TURBOPACK__imported__module__318447__["c"],
    string: __TURBOPACK__imported__module__318447__["x"],
    transform: __TURBOPACK__imported__module__318447__["O"],
    union: __TURBOPACK__imported__module__318447__["_"],
    unknown: __TURBOPACK__imported__module__318447__["r"],
    url: __TURBOPACK__imported__module__318447__["d"]
};
function describe(schema, description) {
    const clone = schema.clone();
    __TURBOPACK__imported__module__525527__["globalRegistry"].add(clone, {
        description
    });
    return clone;
}
//#endregion
//#region src/errors/gateway-error.ts
const symbol$11 = Symbol.for("vercel.ai.gateway.error");
var GatewayError = class GatewayError extends Error {
    constructor({ message, statusCode = 500, cause, generationId, isRetryable = statusCode != null && (statusCode === 408 || statusCode === 409 || statusCode === 429 || statusCode >= 500) }){
        super(generationId ? `${message} [${generationId}]` : message);
        this[symbol$11] = true;
        this.statusCode = statusCode;
        this.cause = cause;
        this.generationId = generationId;
        this.isRetryable = isRetryable;
    }
    /**
	* Checks if the given error is a Gateway Error.
	* @param {unknown} error - The error to check.
	* @returns {boolean} True if the error is a Gateway Error, false otherwise.
	*/ static isInstance(error) {
        return GatewayError.hasMarker(error);
    }
    static hasMarker(error) {
        return typeof error === "object" && error !== null && symbol$11 in error && error[symbol$11] === true;
    }
};
//#endregion
//#region src/errors/gateway-authentication-error.ts
const name$10 = "GatewayAuthenticationError";
const marker$10 = `vercel.ai.gateway.error.${name$10}`;
const symbol$10 = Symbol.for(marker$10);
/**
* Authentication failed - invalid API key or OIDC token
*/ var GatewayAuthenticationError = class GatewayAuthenticationError extends GatewayError {
    constructor({ message = "Authentication failed", statusCode = 401, cause, generationId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$10] = true;
        this.name = name$10;
        this.type = "authentication_error";
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$10 in error;
    }
    /**
	* Creates a contextual error message when authentication fails
	*/ static createContextualError({ apiKeyProvided, oidcTokenProvided, statusCode = 401, cause, generationId }) {
        let contextualMessage;
        if (apiKeyProvided) contextualMessage = `AI Gateway authentication failed: Invalid API key or token.

Create a new API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys

Provide an API key or Vercel access token via 'apiKey' option or 'AI_GATEWAY_API_KEY' environment variable.`;
        else if (oidcTokenProvided) contextualMessage = `AI Gateway authentication failed: Invalid OIDC token.

Run 'npx vercel link' to link your project, then 'vc env pull' to fetch the token.

Alternatively, use an API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys
or pass a Vercel access token via the 'apiKey' option.`;
        else contextualMessage = `AI Gateway authentication failed: No authentication provided.

Option 1 - API key:
Create an API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys
Provide via 'apiKey' option or 'AI_GATEWAY_API_KEY' environment variable.

Option 2 - Vercel access token:
Pass a Vercel personal access token or Vercel app access token via the 'apiKey' option.

Option 3 - OIDC token:
Run 'npx vercel link' to link your project, then 'vc env pull' to fetch the token.`;
        return new GatewayAuthenticationError({
            message: contextualMessage,
            statusCode,
            cause,
            generationId
        });
    }
};
//#endregion
//#region src/errors/gateway-invalid-request-error.ts
const name$9 = "GatewayInvalidRequestError";
const marker$9 = `vercel.ai.gateway.error.${name$9}`;
const symbol$9 = Symbol.for(marker$9);
/**
* Invalid request - missing headers, malformed data, etc.
*/ var GatewayInvalidRequestError = class extends GatewayError {
    constructor({ message = "Invalid request", statusCode = 400, cause, generationId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$9] = true;
        this.name = name$9;
        this.type = "invalid_request_error";
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$9 in error;
    }
};
//#endregion
//#region src/errors/gateway-rate-limit-error.ts
const name$8 = "GatewayRateLimitError";
const marker$8 = `vercel.ai.gateway.error.${name$8}`;
const symbol$8 = Symbol.for(marker$8);
/**
* Rate limit exceeded.
*/ var GatewayRateLimitError = class extends GatewayError {
    constructor({ message = "Rate limit exceeded", statusCode = 429, cause, generationId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$8] = true;
        this.name = name$8;
        this.type = "rate_limit_exceeded";
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$8 in error;
    }
};
//#endregion
//#region src/errors/gateway-model-not-found-error.ts
const name$7 = "GatewayModelNotFoundError";
const marker$7 = `vercel.ai.gateway.error.${name$7}`;
const symbol$7 = Symbol.for(marker$7);
const modelNotFoundParamSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        modelId: z.string()
    })));
/**
* Model not found or not available
*/ var GatewayModelNotFoundError = class extends GatewayError {
    constructor({ message = "Model not found", statusCode = 404, modelId, cause, generationId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$7] = true;
        this.name = name$7;
        this.type = "model_not_found";
        this.modelId = modelId;
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$7 in error;
    }
};
//#endregion
//#region src/errors/gateway-not-found-error.ts
const name$6 = "GatewayNotFoundError";
const marker$6 = `vercel.ai.gateway.error.${name$6}`;
const symbol$6 = Symbol.for(marker$6);
/**
* Not found - the requested Gateway resource does not exist or is not
* visible to the caller (e.g. an unknown async batch/video job id).
* Distinct from `GatewayModelNotFoundError`, which is model-specific.
*/ var GatewayNotFoundError = class extends GatewayError {
    constructor({ message = "Resource not found", statusCode = 404, cause, generationId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$6] = true;
        this.name = name$6;
        this.type = "not_found";
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$6 in error;
    }
};
//#endregion
//#region src/errors/gateway-internal-server-error.ts
const name$5 = "GatewayInternalServerError";
const marker$5 = `vercel.ai.gateway.error.${name$5}`;
const symbol$5 = Symbol.for(marker$5);
/**
* Internal server error from the Gateway
*/ var GatewayInternalServerError = class extends GatewayError {
    constructor({ message = "Internal server error", statusCode = 500, cause, generationId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$5] = true;
        this.name = name$5;
        this.type = "internal_server_error";
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$5 in error;
    }
};
//#endregion
//#region src/errors/gateway-failed-dependency-error.ts
const name$4 = "GatewayFailedDependencyError";
const marker$4 = `vercel.ai.gateway.error.${name$4}`;
const symbol$4 = Symbol.for(marker$4);
/**
* The request could not be fulfilled because a dependency it relied on was not
* available on the credentials or provider used to serve it (HTTP 424). Not
* retryable — the caller must change the request.
*/ var GatewayFailedDependencyError = class extends GatewayError {
    constructor({ message = "Failed dependency", statusCode = 424, cause, generationId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$4] = true;
        this.name = name$4;
        this.type = "failed_dependency";
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$4 in error;
    }
};
//#endregion
//#region src/errors/gateway-forbidden-error.ts
const name$3 = "GatewayForbiddenError";
const marker$3 = `vercel.ai.gateway.error.${name$3}`;
const symbol$3 = Symbol.for(marker$3);
const forbiddenParamSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        ruleId: z.string()
    })));
/**
* Forbidden - the request was rejected by policy (e.g. a routing rule),
* not an authentication failure.
*/ var GatewayForbiddenError = class extends GatewayError {
    constructor({ message = "Forbidden", statusCode = 403, cause, generationId, ruleId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$3] = true;
        this.name = name$3;
        this.type = "forbidden";
        this.ruleId = ruleId;
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$3 in error;
    }
};
//#endregion
//#region src/errors/gateway-access-policy-denied-error.ts
const name$2 = "GatewayAccessPolicyDeniedError";
const marker$2 = `vercel.ai.gateway.error.${name$2}`;
const symbol$2 = Symbol.for(marker$2);
const accessPolicyDeniedParamSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        policyIds: z.optional(z.array(z.string())),
        removedModels: z.optional(z.array(z.string())),
        removedProviders: z.optional(z.array(z.string()))
    })));
/**
* Access policy denied - an AI Gateway access policy that applies to the
* request does not allow the requested model or provider.
*/ var GatewayAccessPolicyDeniedError = class extends GatewayError {
    constructor({ message = "Access policy denied", statusCode = 403, cause, generationId, policyIds, removedModels, removedProviders } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol$2] = true;
        this.name = name$2;
        this.type = "access_policy_denied";
        this.policyIds = policyIds;
        this.removedModels = removedModels;
        this.removedProviders = removedProviders;
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$2 in error;
    }
};
//#endregion
//#region src/errors/gateway-response-error.ts
const name$1 = "GatewayResponseError";
const marker$1 = `vercel.ai.gateway.error.${name$1}`;
const symbol$1 = Symbol.for(marker$1);
/**
* Gateway response parsing error
*/ var GatewayResponseError = class extends GatewayError {
    constructor({ message = "Invalid response from Gateway", statusCode = 502, response, validationError, cause, generationId, isRetryable } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId,
            isRetryable
        });
        this[symbol$1] = true;
        this.name = name$1;
        this.type = "response_error";
        this.response = response;
        this.validationError = validationError;
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol$1 in error;
    }
};
//#endregion
//#region src/errors/create-gateway-error.ts
async function createGatewayErrorFromResponse({ response, statusCode, defaultMessage = "Gateway request failed", cause, authMethod, isRetryable }) {
    const parseResult = await (0, __TURBOPACK__imported__module__122199__["RO"])({
        value: response,
        schema: gatewayErrorResponseSchema
    });
    if (!parseResult.success) {
        const rawGenerationId = typeof response === "object" && response !== null && "generationId" in response ? response.generationId : void 0;
        return new GatewayResponseError({
            message: `Invalid error response format: ${defaultMessage}`,
            statusCode,
            response,
            validationError: parseResult.error,
            cause,
            generationId: rawGenerationId,
            isRetryable
        });
    }
    const validatedResponse = parseResult.value;
    const errorType = validatedResponse.error.type;
    const message = validatedResponse.error.message;
    const generationId = validatedResponse.generationId ?? void 0;
    switch(errorType){
        case "authentication_error":
            return GatewayAuthenticationError.createContextualError({
                apiKeyProvided: authMethod === "api-key",
                oidcTokenProvided: authMethod === "oidc",
                statusCode,
                cause,
                generationId
            });
        case "invalid_request_error":
            return new GatewayInvalidRequestError({
                message,
                statusCode,
                cause,
                generationId
            });
        case "rate_limit_exceeded":
            return new GatewayRateLimitError({
                message,
                statusCode,
                cause,
                generationId
            });
        case "model_not_found":
            {
                const modelResult = await (0, __TURBOPACK__imported__module__122199__["RO"])({
                    value: validatedResponse.error.param,
                    schema: modelNotFoundParamSchema
                });
                return new GatewayModelNotFoundError({
                    message,
                    statusCode,
                    modelId: modelResult.success ? modelResult.value.modelId : void 0,
                    cause,
                    generationId
                });
            }
        case "not_found":
            return new GatewayNotFoundError({
                message,
                statusCode,
                cause,
                generationId
            });
        case "internal_server_error":
            return new GatewayInternalServerError({
                message,
                statusCode,
                cause,
                generationId
            });
        case "failed_dependency":
            return new GatewayFailedDependencyError({
                message,
                statusCode,
                cause,
                generationId
            });
        case "forbidden":
            {
                const ruleResult = await (0, __TURBOPACK__imported__module__122199__["RO"])({
                    value: validatedResponse.error.param,
                    schema: forbiddenParamSchema
                });
                return new GatewayForbiddenError({
                    message,
                    statusCode,
                    cause,
                    generationId,
                    ruleId: ruleResult.success ? ruleResult.value.ruleId : void 0
                });
            }
        case "access_policy_denied":
            {
                const paramResult = await (0, __TURBOPACK__imported__module__122199__["RO"])({
                    value: validatedResponse.error.param,
                    schema: accessPolicyDeniedParamSchema
                });
                const param = paramResult.success ? paramResult.value : void 0;
                return new GatewayAccessPolicyDeniedError({
                    message,
                    statusCode,
                    cause,
                    generationId,
                    policyIds: param?.policyIds,
                    removedModels: param?.removedModels,
                    removedProviders: param?.removedProviders
                });
            }
        default:
            return new GatewayInternalServerError({
                message,
                statusCode,
                cause,
                generationId
            });
    }
}
const gatewayErrorResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        error: z.object({
            message: z.string(),
            type: z.nullish(z.string()),
            param: z.nullish(z.unknown()),
            code: z.nullish(z.union([
                z.string(),
                z.number()
            ]))
        }),
        generationId: z.nullish(z.string())
    })));
//#endregion
//#region src/errors/extract-api-call-response.ts
function extractApiCallResponse(error) {
    if (error.data !== void 0) return error.data;
    if (error.responseBody != null) try {
        return (0, __TURBOPACK__imported__module__122199__["Dw"])(error.responseBody);
    } catch  {
        return error.responseBody;
    }
    return {};
}
//#endregion
//#region src/errors/gateway-timeout-error.ts
const name = "GatewayTimeoutError";
const marker = `vercel.ai.gateway.error.${name}`;
const symbol = Symbol.for(marker);
/**
* Client request timed out before receiving a response.
*/ var GatewayTimeoutError = class GatewayTimeoutError extends GatewayError {
    constructor({ message = "Request timed out", statusCode = 408, cause, generationId } = {}){
        super({
            message,
            statusCode,
            cause,
            generationId
        });
        this[symbol] = true;
        this.name = name;
        this.type = "timeout_error";
    }
    static isInstance(error) {
        return GatewayError.hasMarker(error) && symbol in error;
    }
    /**
	* Creates a helpful timeout error message with troubleshooting guidance
	*/ static createTimeoutError({ originalMessage, statusCode = 408, cause, generationId }) {
        const message = `Gateway request timed out: ${originalMessage}

    This is a client-side timeout. To resolve this, increase your timeout configuration: https://vercel.com/docs/ai-gateway/capabilities/video-generation#extending-timeouts-for-node.js`;
        return new GatewayTimeoutError({
            message,
            statusCode,
            cause,
            generationId
        });
    }
};
//#endregion
//#region src/errors/as-gateway-error.ts
/**
* Checks if an error is a timeout error from undici.
* Only checks undici-specific error codes to avoid false positives.
*/ function isTimeoutError(error) {
    if (!(error instanceof Error)) return false;
    const errorCode = error.code;
    if (typeof errorCode === "string") return [
        "UND_ERR_HEADERS_TIMEOUT",
        "UND_ERR_BODY_TIMEOUT",
        "UND_ERR_CONNECT_TIMEOUT"
    ].includes(errorCode);
    return false;
}
async function asGatewayError(error, authMethod) {
    if ((error instanceof Error || typeof DOMException === "function" && error instanceof DOMException) && (error.name === "AbortError" || error.name === "TimeoutError")) throw error;
    if (GatewayError.isInstance(error)) return error;
    if (isTimeoutError(error)) return GatewayTimeoutError.createTimeoutError({
        originalMessage: error instanceof Error ? error.message : "Unknown error",
        cause: error
    });
    if (__TURBOPACK__imported__module__721833__["k"].isInstance(error)) {
        if (error.cause && isTimeoutError(error.cause)) return GatewayTimeoutError.createTimeoutError({
            originalMessage: error.message,
            cause: error
        });
        return await createGatewayErrorFromResponse({
            response: extractApiCallResponse(error),
            statusCode: error.statusCode ?? 500,
            defaultMessage: "Gateway request failed",
            cause: error,
            authMethod,
            isRetryable: error.isRetryable && (error.statusCode == null || error.statusCode < 400) ? true : void 0
        });
    }
    return await createGatewayErrorFromResponse({
        response: {},
        statusCode: 500,
        defaultMessage: error instanceof Error ? `Gateway request failed: ${error.message}` : "Unknown Gateway error",
        cause: error,
        authMethod
    });
}
//#endregion
//#region src/gateway-headers.ts
const GATEWAY_AUTH_METHOD_HEADER = "ai-gateway-auth-method";
const VERCEL_AI_GATEWAY_TEAM_HEADER = "x-vercel-ai-gateway-team";
//#endregion
//#region src/errors/parse-auth-method.ts
async function parseAuthMethod(headers) {
    const result = await (0, __TURBOPACK__imported__module__122199__["RO"])({
        value: headers[GATEWAY_AUTH_METHOD_HEADER],
        schema: gatewayAuthMethodSchema
    });
    return result.success ? result.value : void 0;
}
const gatewayAuthMethodSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.literal("api-key"),
        z.literal("oidc")
    ])));
//#endregion
//#region src/gateway-model-entry.ts
const KNOWN_MODEL_TYPES = [
    "embedding",
    "decision",
    "evaluation",
    "extraction",
    "image",
    "language",
    "realtime",
    "reranking",
    "speech",
    "transcription",
    "video"
];
//#endregion
//#region src/gateway-fetch-metadata.ts
var GatewayFetchMetadata = class {
    constructor(config){
        this.config = config;
    }
    async getAvailableModels() {
        try {
            const { value } = await (0, __TURBOPACK__imported__module__122199__["I_"])({
                url: `${this.config.baseURL}/config`,
                validateUrl: false,
                headers: this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0,
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayAvailableModelsResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                fetch: this.config.fetch
            });
            return value;
        } catch (error) {
            throw await asGatewayError(error);
        }
    }
    async getCredits() {
        try {
            const baseUrl = new URL(this.config.baseURL);
            const headers = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
            const url = new URL("/v1/credits", baseUrl.origin);
            const teamIdOrSlug = getTeamIdOrSlug(headers);
            if (teamIdOrSlug) url.searchParams.set(teamIdOrSlug.startsWith("team_") ? "teamId" : "slug", teamIdOrSlug);
            const { value } = await (0, __TURBOPACK__imported__module__122199__["I_"])({
                url: url.toString(),
                validateUrl: false,
                headers,
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayCreditsResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                fetch: this.config.fetch
            });
            return value;
        } catch (error) {
            throw await asGatewayError(error);
        }
    }
};
function getTeamIdOrSlug(headers) {
    if (!headers) return void 0;
    for (const [name, value] of Object.entries(headers))if (name.toLowerCase() === "x-vercel-ai-gateway-team") return value?.trim() || void 0;
}
const gatewayAvailableModelsResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        models: z.pipe(z.array(z.object({
            id: z.string(),
            name: z.string(),
            description: z.nullish(z.string()),
            pricing: z.nullish(z.pipe(z.object({
                input: z.string(),
                output: z.string(),
                input_cache_read: z.nullish(z.string()),
                input_cache_write: z.nullish(z.string())
            }), z.transform(({ input, output, input_cache_read, input_cache_write })=>({
                    input,
                    output,
                    ...input_cache_read ? {
                        cachedInputTokens: input_cache_read
                    } : {},
                    ...input_cache_write ? {
                        cacheCreationInputTokens: input_cache_write
                    } : {}
                })))),
            specification: z.object({
                specificationVersion: z.literal("v4"),
                provider: z.string(),
                modelId: z.string()
            }),
            modelType: z.nullish(z.string())
        })), z.transform((models)=>models.filter((m)=>m.modelType == null || KNOWN_MODEL_TYPES.includes(m.modelType))))
    })));
const gatewayCreditsResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.pipe(z.object({
        balance: z.string(),
        total_used: z.string()
    }), z.transform(({ balance, total_used })=>({
            balance,
            totalUsed: total_used
        })))));
//#endregion
//#region src/gateway-spend-report.ts
var GatewaySpendReport = class {
    constructor(config){
        this.config = config;
    }
    async getSpendReport(params) {
        try {
            const baseUrl = new URL(this.config.baseURL);
            const searchParams = new URLSearchParams();
            searchParams.set("start_date", params.startDate);
            searchParams.set("end_date", params.endDate);
            if (params.groupBy) searchParams.set("group_by", params.groupBy);
            if (params.datePart) searchParams.set("date_part", params.datePart);
            if (params.userId) searchParams.set("user_id", params.userId);
            if (params.model) searchParams.set("model", params.model);
            if (params.provider) searchParams.set("provider", params.provider);
            if (params.credentialType) searchParams.set("credential_type", params.credentialType);
            if (params.tags && params.tags.length > 0) searchParams.set("tags", params.tags.join(","));
            const { value } = await (0, __TURBOPACK__imported__module__122199__["I_"])({
                url: `${baseUrl.origin}/v1/report?${searchParams.toString()}`,
                validateUrl: false,
                headers: this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0,
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewaySpendReportResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                fetch: this.config.fetch
            });
            return value;
        } catch (error) {
            throw await asGatewayError(error);
        }
    }
};
const gatewaySpendReportResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        results: z.array(z.pipe(z.object({
            day: z.optional(z.string()),
            hour: z.optional(z.string()),
            user: z.optional(z.string()),
            model: z.optional(z.string()),
            tag: z.optional(z.string()),
            provider: z.optional(z.string()),
            credential_type: z.optional(z.enum([
                "byok",
                "system"
            ])),
            total_cost: z.number(),
            market_cost: z.optional(z.number()),
            input_tokens: z.optional(z.number()),
            output_tokens: z.optional(z.number()),
            cached_input_tokens: z.optional(z.number()),
            cache_creation_input_tokens: z.optional(z.number()),
            reasoning_tokens: z.optional(z.number()),
            request_count: z.optional(z.number())
        }), z.transform(({ credential_type, total_cost, market_cost, input_tokens, output_tokens, cached_input_tokens, cache_creation_input_tokens, reasoning_tokens, request_count, ...rest })=>({
                ...rest,
                ...credential_type !== void 0 ? {
                    credentialType: credential_type
                } : {},
                totalCost: total_cost,
                ...market_cost !== void 0 ? {
                    marketCost: market_cost
                } : {},
                ...input_tokens !== void 0 ? {
                    inputTokens: input_tokens
                } : {},
                ...output_tokens !== void 0 ? {
                    outputTokens: output_tokens
                } : {},
                ...cached_input_tokens !== void 0 ? {
                    cachedInputTokens: cached_input_tokens
                } : {},
                ...cache_creation_input_tokens !== void 0 ? {
                    cacheCreationInputTokens: cache_creation_input_tokens
                } : {},
                ...reasoning_tokens !== void 0 ? {
                    reasoningTokens: reasoning_tokens
                } : {},
                ...request_count !== void 0 ? {
                    requestCount: request_count
                } : {}
            }))))
    })));
//#endregion
//#region src/gateway-generation-info.ts
var GatewayGenerationInfoFetcher = class {
    constructor(config){
        this.config = config;
    }
    async getGenerationInfo(params) {
        try {
            const baseUrl = new URL(this.config.baseURL);
            const { value } = await (0, __TURBOPACK__imported__module__122199__["I_"])({
                url: `${baseUrl.origin}/v1/generation?id=${encodeURIComponent(params.id)}`,
                validateUrl: false,
                headers: this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0,
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayGenerationInfoResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                fetch: this.config.fetch
            });
            return value;
        } catch (error) {
            throw await asGatewayError(error);
        }
    }
};
const gatewayGenerationInfoResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.pipe(z.object({
        data: z.pipe(z.object({
            id: z.string(),
            total_cost: z.number(),
            market_cost: z.nullish(z.number()),
            surcharge_cost: z.nullish(z.number()),
            gateway_cost: z.nullish(z.number()),
            upstream_inference_cost: z.number(),
            usage: z.number(),
            created_at: z.string(),
            model: z.string(),
            is_byok: z.boolean(),
            provider_name: z.string(),
            streamed: z.boolean(),
            finish_reason: z.string(),
            latency: z.number(),
            generation_time: z.number(),
            native_tokens_prompt: z.number(),
            native_tokens_completion: z.number(),
            native_tokens_reasoning: z.number(),
            native_tokens_cached: z.number(),
            native_tokens_cache_creation: z.number(),
            billable_web_search_calls: z.number()
        }), z.transform(({ total_cost, market_cost, surcharge_cost, gateway_cost, upstream_inference_cost, created_at, is_byok, provider_name, finish_reason, generation_time, native_tokens_prompt, native_tokens_completion, native_tokens_reasoning, native_tokens_cached, native_tokens_cache_creation, billable_web_search_calls, ...rest })=>({
                ...rest,
                totalCost: total_cost,
                ...market_cost != null ? {
                    marketCost: market_cost
                } : {},
                ...surcharge_cost != null ? {
                    surchargeCost: surcharge_cost
                } : {},
                ...gateway_cost != null ? {
                    gatewayCost: gateway_cost
                } : {},
                upstreamInferenceCost: upstream_inference_cost,
                createdAt: created_at,
                isByok: is_byok,
                providerName: provider_name,
                finishReason: finish_reason,
                generationTime: generation_time,
                promptTokens: native_tokens_prompt,
                completionTokens: native_tokens_completion,
                reasoningTokens: native_tokens_reasoning,
                cachedTokens: native_tokens_cached,
                cacheCreationTokens: native_tokens_cache_creation,
                billableWebSearchCalls: billable_web_search_calls
            })))
    }), z.transform(({ data })=>data))));
//#endregion
//#region src/redact-gateway-request-credentials.ts
const REDACTED = "[redacted]";
/**
* Gateway request bodies can carry request-scoped BYOK credentials in
* `providerOptions.gateway.byok`. The credentials must reach the Gateway and
* stay on application-facing errors, but telemetry-only copies must not expose
* them.
*/ function withGatewayRequestTelemetryRedaction(value) {
    if (!isRecord$1(value)) return value;
    const body = value;
    if (!hasByok(body.providerOptions) && !hasRequestByok(body.requests)) return value;
    return (0, __TURBOPACK__imported__module__122199__["jw"])(body, (redacted)=>({
            ...redacted,
            ...hasByok(redacted.providerOptions) && {
                providerOptions: redactProviderOptions(redacted.providerOptions)
            },
            ...Array.isArray(redacted.requests) && {
                requests: redacted.requests.map(redactRequestProviderOptions)
            }
        }));
}
/** Batch bodies nest the same provider options in every request's options. */ function redactRequestProviderOptions(request) {
    if (!isRecord$1(request) || !isRecord$1(request.options)) return request;
    const options = request.options;
    if (!hasByok(options.providerOptions)) return request;
    return {
        ...request,
        options: {
            ...options,
            providerOptions: redactProviderOptions(options.providerOptions)
        }
    };
}
function redactProviderOptions(value) {
    if (!isRecord$1(value) || !isRecord$1(value.gateway)) return value;
    return {
        ...value,
        gateway: {
            ...value.gateway,
            byok: redactByok(value.gateway.byok)
        }
    };
}
/** Keep provider names and credential shapes; replace every BYOK value. */ function redactByok(value) {
    if (Array.isArray(value)) return value.map(redactByok);
    if (isRecord$1(value)) return Object.fromEntries(Object.entries(value).map(([key, entry])=>[
            key,
            redactByok(entry)
        ]));
    return REDACTED;
}
function hasByok(providerOptions) {
    return isRecord$1(providerOptions) && isRecord$1(providerOptions.gateway) && providerOptions.gateway.byok !== void 0;
}
function hasRequestByok(requests) {
    return Array.isArray(requests) && requests.some((request)=>{
        if (!isRecord$1(request) || !isRecord$1(request.options)) return false;
        return hasByok(request.options.providerOptions);
    });
}
function isRecord$1(value) {
    return value != null && typeof value === "object" && !Array.isArray(value);
}
//#endregion
//#region src/gateway-batch.ts
var GatewayBatch = class {
    constructor(config){
        this.config = config;
        this.specificationVersion = "v4";
        this.supportedUrls = {
            "*/*": [
                /.*/
            ]
        };
        this.provider = `${config.provider}.batch`;
    }
    /**
	* Starts a durable batch of text-generation requests through the Gateway's
	* async batch surface (`POST {baseURL}/batch/start`). The returned
	* `batchId` is the Gateway job id — provider-native batch ids stay
	* server-side, so status and results always route back through the
	* Gateway job.
	*/ async doStartBatch({ requests, providerOptions, headers, abortSignal, webhookUrl }) {
        assertTextBatchRequests(requests);
        const modelId = validateSingleModel(requests);
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        const idempotencyKey = getGatewayBatchIdempotencyKey(providerOptions);
        const forwardedProviderOptions = omitGatewayIdempotencyKey(providerOptions);
        try {
            const { value: responseBody } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getBatchUrl("start"),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers, {
                    "ai-model-id": modelId
                }, await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders), idempotencyKey != null ? {
                    "idempotency-key": idempotencyKey
                } : void 0),
                body: withGatewayRequestTelemetryRedaction({
                    ...webhookUrl != null && {
                        callbackUrl: webhookUrl
                    },
                    requests: requests.map((request)=>({
                            id: request.id,
                            type: request.type,
                            modelId: request.modelId,
                            options: maybeEncodeBatchFileParts(request.options)
                        })),
                    ...forwardedProviderOptions != null && {
                        providerOptions: forwardedProviderOptions
                    }
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayBatchStartResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                batchId: responseBody.batchId,
                ...convertGatewayBatchStatus(responseBody),
                warnings: responseBody.warnings ?? []
            };
        } catch (error) {
            if (isAbortOrTimeoutError(error)) throw error;
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    /**
	* Retrieves the lifecycle status of a Gateway batch job
	* (`POST {baseURL}/batch/status`).
	*/ async doGetBatchStatus({ batchId, headers, abortSignal }) {
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { value: responseBody } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getBatchUrl("status"),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers, await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: {
                    batchId
                },
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayBatchStatusResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return convertGatewayBatchStatus(responseBody);
        } catch (error) {
            if (isAbortOrTimeoutError(error)) throw error;
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    /**
	* Streams the per-request results of a terminal Gateway batch job
	* (`POST {baseURL}/batch/results`, `application/x-ndjson`: one
	* `BatchV4ItemResult` JSON object per line). Items are validated minimally
	* (id + status) and passed through — the Gateway sanitizes them
	* server-side. The route responds 400 while the batch is non-terminal.
	*/ async doGetBatchResults({ batchId, headers, abortSignal }) {
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { value: lines } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getBatchUrl("results"),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers, await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: {
                    batchId
                },
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["uM"])(gatewayBatchItemResultLineSchema, {
                    maxLineBytes: this.config.maxLineBytes
                }),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return (0, __TURBOPACK__imported__module__122199__["rP"])(convertGatewayBatchResultLines(lines));
        } catch (error) {
            if (isAbortOrTimeoutError(error)) throw error;
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    /** Requests cancellation; status and partial results remain separate reads. */ async doCancelBatch({ batchId, headers, abortSignal }) {
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { value: responseBody } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getBatchUrl("cancel"),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers, await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: {
                    batchId
                },
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayBatchStatusResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                ...responseBody.providerMetadata != null && {
                    providerMetadata: responseBody.providerMetadata
                }
            };
        } catch (error) {
            if (isAbortOrTimeoutError(error)) throw error;
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    getBatchUrl(path) {
        return `${this.config.baseURL}/batch/${path}`;
    }
};
function maybeEncodeBatchFileParts(options) {
    for (const message of options.prompt){
        if (!Array.isArray(message.content)) continue;
        for (const part of message.content)if (part.type === "file" || part.type === "reasoning-file") part.data = maybeBase64EncodeFileData$1(part.data);
        else if (part.type === "tool-result" && part.output.type === "content") {
            for (const contentPart of part.output.value)if (contentPart.type === "file") contentPart.data = maybeBase64EncodeFileData$1(contentPart.data);
        }
    }
    return options;
}
function maybeBase64EncodeFileData$1(data) {
    if (data.type === "data") {
        const bytes = data.data;
        if (bytes instanceof Uint8Array) return {
            ...data,
            data: __TURBOPACK__imported__module__467034__["Buffer"].from(bytes).toString("base64")
        };
    }
    return data;
}
function validateSingleModel(requests) {
    const modelId = requests[0]?.modelId;
    if (modelId == null) throw new __TURBOPACK__imported__module__721833__["b"]({
        argument: "requests",
        message: "The AI Gateway Batch API requires at least one request."
    });
    for (const request of requests)if (request.modelId !== modelId) throw new __TURBOPACK__imported__module__721833__["b"]({
        argument: "requests",
        message: `The AI Gateway Batch API requires all requests in a batch to use the same model. Found "${modelId}" and "${request.modelId}".`
    });
    return modelId;
}
function assertTextBatchRequests(requests) {
    for (const request of requests){
        const requestType = request.type;
        if (requestType !== "text") throw new __TURBOPACK__imported__module__721833__["E"]({
            functionality: `batch request type: ${requestType}`,
            message: `The AI Gateway Batch API does not support batch requests with type "${requestType}".`
        });
    }
}
/**
* Extracts the optional Gateway idempotency key from
* `providerOptions.gateway.idempotencyKey`. It is sent as the
* `idempotency-key` request header — the Gateway's replay contract for batch
* starts — and stripped from the forwarded body by
* `omitGatewayIdempotencyKey`.
*/ function getGatewayBatchIdempotencyKey(providerOptions) {
    const gatewayOptions = providerOptions?.gateway;
    if (gatewayOptions == null || typeof gatewayOptions !== "object" || Array.isArray(gatewayOptions)) return;
    const key = gatewayOptions.idempotencyKey;
    return typeof key === "string" && key.length > 0 ? key : void 0;
}
/**
* Removes `gateway.idempotencyKey` from the providerOptions forwarded in the
* request body. The key is transport metadata (it rides the `idempotency-key`
* header); the Gateway hashes the raw body for replay payload identity but
* normalizes the header separately, so keeping it out of the payload prevents
* equivalent retries from producing different digests (a false 422).
*/ function omitGatewayIdempotencyKey(providerOptions) {
    const gatewayOptions = providerOptions?.gateway;
    if (gatewayOptions == null || typeof gatewayOptions !== "object" || Array.isArray(gatewayOptions) || !("idempotencyKey" in gatewayOptions)) return providerOptions;
    const { idempotencyKey: _idempotencyKey, ...restGatewayOptions } = gatewayOptions;
    const restProviderOptions = {
        ...providerOptions
    };
    if (Object.keys(restGatewayOptions).length === 0) delete restProviderOptions.gateway;
    else restProviderOptions.gateway = restGatewayOptions;
    if (Object.keys(restProviderOptions).length === 0) return;
    return restProviderOptions;
}
/**
* Matches cancellation errors (`AbortError`/`TimeoutError`), which
* `asGatewayError` would otherwise wrap into a retryable Gateway 500. Kept
* local because `isAbortError` is not exported from `@ai-sdk/provider-utils`;
* `DOMException` does not extend `Error`, so both must be checked.
*/ function isAbortOrTimeoutError(error) {
    if (!(error instanceof Error || error instanceof DOMException)) return false;
    return error.name === "AbortError" || error.name === "TimeoutError";
}
function convertGatewayBatchStatus(body) {
    const requestCounts = (0, __TURBOPACK__imported__module__122199__["$e"])({
        total: body.requestCounts?.total,
        pending: body.requestCounts?.pending,
        completed: body.requestCounts?.completed,
        failed: body.requestCounts?.failed
    });
    return {
        status: body.status,
        ...body.rawStatus != null && {
            rawStatus: body.rawStatus
        },
        ...requestCounts != null && {
            requestCounts
        },
        ...body.error != null && {
            error: {
                message: body.error.message,
                ...body.error.type != null && {
                    type: body.error.type
                },
                ...body.error.code != null && {
                    code: body.error.code
                },
                ...body.error.statusCode != null && {
                    statusCode: body.error.statusCode
                }
            }
        },
        ...body.createdAt != null && {
            createdAt: body.createdAt
        },
        ...body.expiresAt != null && {
            expiresAt: body.expiresAt
        },
        ...body.providerMetadata != null && {
            providerMetadata: body.providerMetadata
        }
    };
}
/**
* Converts the minimally validated Gateway batch result lines. The Gateway
* already sanitizes the complete result objects server-side.
*
* @yields Each Gateway batch item result.
*/ async function* convertGatewayBatchResultLines(lines) {
    for await (const line of lines){
        const item = line;
        if (item.status === "succeeded") {
            const response = item.result?.response;
            if (response !== void 0 && typeof response.timestamp === "string") response.timestamp = new Date(response.timestamp);
        }
        yield item;
    }
}
const gatewayBatchItemResultLineSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.catchall(z.object({
        type: z.literal("text"),
        id: z.string(),
        status: z.enum([
            "cancelled",
            "expired",
            "failed",
            "succeeded"
        ])
    }), z.unknown())));
const gatewayBatchErrorSchema = ()=>z.object({
        message: z.string(),
        type: z.nullish(z.string()),
        code: z.nullish(z.string()),
        statusCode: z.nullish(z.number())
    });
const gatewayBatchRequestCountsSchema = ()=>z.object({
        total: z.nullish(z.number()),
        pending: z.nullish(z.number()),
        completed: z.nullish(z.number()),
        failed: z.nullish(z.number())
    });
const gatewayBatchProviderMetadataSchema = ()=>z.record(z.string(), z.record(z.string(), z.unknown()));
const gatewayBatchStatusFieldsSchema = ()=>z.object({
        status: z.enum([
            "completed",
            "failed",
            "pending"
        ]),
        rawStatus: z.nullish(z.string()),
        requestCounts: z.nullish(gatewayBatchRequestCountsSchema()),
        error: z.nullish(gatewayBatchErrorSchema()),
        createdAt: z.nullish(z.string()),
        expiresAt: z.nullish(z.string()),
        providerMetadata: z.nullish(gatewayBatchProviderMetadataSchema())
    });
const gatewayBatchStartResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.extend(gatewayBatchStatusFieldsSchema(), {
        batchId: z.string(),
        warnings: z.nullish(z.array(z.catchall(z.object({
            requestId: z.nullish(z.string()),
            warning: z.unknown()
        }), z.unknown())))
    })));
const gatewayBatchStatusResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(gatewayBatchStatusFieldsSchema()));
//#endregion
//#region src/gateway-language-model.ts
var GatewayLanguageModel = class GatewayLanguageModel {
    static [__TURBOPACK__imported__module__915090__["d"]](model) {
        return (0, __TURBOPACK__imported__module__122199__["xj"])({
            modelId: model.modelId,
            config: model.config
        });
    }
    static [__TURBOPACK__imported__module__915090__["_"]](options) {
        return new GatewayLanguageModel(options.modelId, options.config);
    }
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
        this.supportedUrls = {
            "*/*": [
                /.*/
            ]
        };
    }
    get provider() {
        return this.config.provider;
    }
    async getArgs(options) {
        const { abortSignal: _abortSignal, ...optionsWithoutSignal } = options;
        return {
            args: withGatewayRequestTelemetryRedaction(this.maybeEncodeFileParts(optionsWithoutSignal)),
            warnings: []
        };
    }
    async doGenerate(options) {
        const { args, warnings } = await this.getArgs(options);
        const { abortSignal } = options;
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody, rawValue: rawResponse } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, options.headers, this.getModelConfigHeaders(this.modelId, false), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: args,
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(z.any()),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                ...responseBody,
                request: {
                    body: args
                },
                response: {
                    headers: responseHeaders,
                    body: rawResponse
                },
                warnings: [
                    ...responseBody.warnings ?? [],
                    ...warnings
                ]
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    async doStream(options) {
        const { args, warnings } = await this.getArgs(options);
        const { abortSignal } = options;
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { value: response, responseHeaders } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, options.headers, this.getModelConfigHeaders(this.modelId, true), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: args,
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["Am"])(z.any()),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                stream: response.pipeThrough(new TransformStream({
                    start (controller) {
                        if (warnings.length > 0) controller.enqueue({
                            type: "stream-start",
                            warnings
                        });
                    },
                    transform (chunk, controller) {
                        if (chunk.success) {
                            const streamPart = chunk.value;
                            if (streamPart.type === "raw" && !options.includeRawChunks) return;
                            if (streamPart.type === "response-metadata" && streamPart.timestamp && typeof streamPart.timestamp === "string") streamPart.timestamp = new Date(streamPart.timestamp);
                            controller.enqueue(streamPart);
                        } else controller.error(chunk.error);
                    }
                })),
                request: {
                    body: args
                },
                response: {
                    headers: responseHeaders
                }
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    /**
	* Encodes inline `Uint8Array` file data to a base64 string in place.
	* @param options - The options to encode.
	* @returns The options with the file data encoded.
	*/ maybeEncodeFileParts(options) {
        for (const message of options.prompt){
            if (!Array.isArray(message.content)) continue;
            for (const part of message.content)if (part.type === "file" || part.type === "reasoning-file") part.data = maybeBase64EncodeFileData(part.data);
            else if (part.type === "tool-result" && part.output.type === "content") {
                for (const contentPart of part.output.value)if (contentPart.type === "file") contentPart.data = maybeBase64EncodeFileData(contentPart.data);
            }
        }
        return options;
    }
    getUrl() {
        return `${this.config.baseURL}/language-model`;
    }
    getModelConfigHeaders(modelId, streaming) {
        return {
            "ai-language-model-specification-version": "4",
            "ai-language-model-id": modelId,
            "ai-language-model-streaming": String(streaming)
        };
    }
};
function maybeBase64EncodeFileData(data) {
    if (data.type === "data") {
        const bytes = data.data;
        if (bytes instanceof Uint8Array) return {
            ...data,
            data: __TURBOPACK__imported__module__467034__["Buffer"].from(bytes).toString("base64")
        };
    }
    return data;
}
//#endregion
//#region src/gateway-embedding-model.ts
var GatewayEmbeddingModel = class GatewayEmbeddingModel {
    static [__TURBOPACK__imported__module__915090__["d"]](model) {
        return (0, __TURBOPACK__imported__module__122199__["xj"])({
            modelId: model.modelId,
            config: model.config
        });
    }
    static [__TURBOPACK__imported__module__915090__["_"]](options) {
        return new GatewayEmbeddingModel(options.modelId, options.config);
    }
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
        this.maxEmbeddingsPerCall = 2048;
        this.supportsParallelCalls = true;
    }
    get provider() {
        return this.config.provider;
    }
    async doEmbed({ values, dimensions, headers, abortSignal, providerOptions }) {
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody, rawValue } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: withGatewayRequestTelemetryRedaction({
                    values,
                    dimensions,
                    ...providerOptions ? {
                        providerOptions
                    } : {}
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayEmbeddingResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                embeddings: responseBody.embeddings,
                usage: responseBody.usage ?? void 0,
                providerMetadata: responseBody.providerMetadata,
                response: {
                    headers: responseHeaders,
                    body: rawValue
                },
                warnings: responseBody.warnings ?? []
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    getUrl() {
        return `${this.config.baseURL}/embedding-model`;
    }
    getModelConfigHeaders() {
        return {
            "ai-embedding-model-specification-version": "4",
            "ai-model-id": this.modelId
        };
    }
};
const gatewayEmbeddingWarningSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("unsupported"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("compatibility"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("deprecated"),
            setting: z.string(),
            message: z.string()
        }),
        z.object({
            type: z.literal("other"),
            message: z.string()
        })
    ]);
const gatewayEmbeddingResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        embeddings: z.array(z.array(z.number())),
        usage: z.nullish(z.object({
            tokens: z.number()
        })),
        warnings: z.optional(z.array(gatewayEmbeddingWarningSchema())),
        providerMetadata: z.optional(z.record(z.string(), z.record(z.string(), z.unknown())))
    })));
//#endregion
//#region src/gateway-image-model.ts
var GatewayImageModel = class GatewayImageModel {
    static [__TURBOPACK__imported__module__915090__["d"]](model) {
        return (0, __TURBOPACK__imported__module__122199__["xj"])({
            modelId: model.modelId,
            config: model.config
        });
    }
    static [__TURBOPACK__imported__module__915090__["_"]](options) {
        return new GatewayImageModel(options.modelId, options.config);
    }
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
        this.maxImagesPerCall = Number.MAX_SAFE_INTEGER;
    }
    get provider() {
        return this.config.provider;
    }
    async doGenerate({ prompt, n, size, aspectRatio, seed, files, mask, providerOptions, headers, abortSignal }) {
        const gatewayOptions = providerOptions?.gateway;
        const streamingImageDecoding = gatewayOptions?.experimental_streamingImageDecoding === true;
        let requestProviderOptions = providerOptions;
        if (gatewayOptions && "experimental_streamingImageDecoding" in gatewayOptions) {
            const { experimental_streamingImageDecoding: _, ...serviceOptions } = gatewayOptions;
            requestProviderOptions = {
                ...providerOptions
            };
            if (Object.keys(serviceOptions).length > 0) requestProviderOptions.gateway = serviceOptions;
            else delete requestProviderOptions.gateway;
            if (Object.keys(requestProviderOptions).length === 0) requestProviderOptions = void 0;
        }
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: withGatewayRequestTelemetryRedaction({
                    prompt,
                    n,
                    ...size && {
                        size
                    },
                    ...aspectRatio && {
                        aspectRatio
                    },
                    ...seed != null && {
                        seed
                    },
                    ...requestProviderOptions && {
                        providerOptions: requestProviderOptions
                    },
                    ...files && {
                        files: files.map((file)=>maybeEncodeImageFile(file))
                    },
                    ...mask && {
                        mask: maybeEncodeImageFile(mask)
                    }
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayImageResponseSchema, streamingImageDecoding ? {
                    experimental_binaryFields: [
                        "images[*]"
                    ]
                } : void 0),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                images: toImageModelImages(responseBody.images),
                ...responseBody.isRetryable != null && {
                    isRetryable: responseBody.isRetryable
                },
                warnings: responseBody.warnings ?? [],
                providerMetadata: responseBody.providerMetadata,
                response: {
                    timestamp: /* @__PURE__ */ new Date(),
                    modelId: this.modelId,
                    headers: responseHeaders
                },
                ...responseBody.usage != null && {
                    usage: {
                        inputTokens: responseBody.usage.inputTokens ?? void 0,
                        outputTokens: responseBody.usage.outputTokens ?? void 0,
                        totalTokens: responseBody.usage.totalTokens ?? void 0
                    }
                }
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    getUrl() {
        return `${this.config.baseURL}/image-model`;
    }
    getModelConfigHeaders() {
        return {
            "ai-image-model-specification-version": "4",
            "ai-model-id": this.modelId
        };
    }
};
function maybeEncodeImageFile(file) {
    if (file.type === "file" && file.data instanceof Uint8Array) return {
        ...file,
        data: (0, __TURBOPACK__imported__module__122199__["t7"])(file.data)
    };
    return file;
}
function toImageModelImages(images) {
    if (images.every((image)=>typeof image === "string")) return images;
    return images.map((image)=>typeof image === "string" ? (0, __TURBOPACK__imported__module__122199__["d_"])(image) : image);
}
const providerMetadataEntrySchema$3 = ()=>z.catchall(z.object({
        images: z.optional(z.array(z.unknown()))
    }), z.unknown());
const gatewayImageWarningSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("unsupported"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("compatibility"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("deprecated"),
            setting: z.string(),
            message: z.string()
        }),
        z.object({
            type: z.literal("other"),
            message: z.string()
        })
    ]);
const gatewayImageUsageSchema = ()=>z.object({
        inputTokens: z.nullish(z.number()),
        outputTokens: z.nullish(z.number()),
        totalTokens: z.nullish(z.number())
    });
const gatewayImageResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        images: z.array(z.union([
            z.string(),
            z.instanceof(Uint8Array)
        ])),
        isRetryable: z.optional(z.boolean()),
        warnings: z.optional(z.array(gatewayImageWarningSchema())),
        providerMetadata: z.optional(z.record(z.string(), providerMetadataEntrySchema$3())),
        usage: z.optional(gatewayImageUsageSchema())
    })));
//#endregion
//#region src/gateway-video-model.ts
/**
* Maximum size of the result event: 512 * 1024 * 1024 characters.
*
* The result event contains all generated videos, which can be base64 encoded,
* so it can be much larger than the default maximum event size. The limit is
* about the maximum length of a string in V8.
*/ const MAX_RESULT_EVENT_SIZE = 536870912;
var GatewayVideoModel = class {
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
        this.maxVideosPerCall = Number.MAX_SAFE_INTEGER;
    }
    get provider() {
        return this.config.provider;
    }
    async doGenerate(options) {
        const { headers, abortSignal } = options;
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders), {
                    accept: "text/event-stream"
                }),
                body: withGatewayRequestTelemetryRedaction(this.buildRequestBody(options)),
                successfulResponseHandler: async ({ response, url, requestBodyValues })=>{
                    if (response.body == null) throw new __TURBOPACK__imported__module__721833__["k"]({
                        message: "SSE response body is empty",
                        url,
                        requestBodyValues,
                        statusCode: response.status
                    });
                    const reader = (0, __TURBOPACK__imported__module__122199__["rD"])({
                        stream: response.body,
                        schema: gatewayVideoEventSchema,
                        maxEventSize: MAX_RESULT_EVENT_SIZE
                    }).getReader();
                    const { done, value: parseResult } = await reader.read();
                    reader.releaseLock();
                    if (done || !parseResult) throw new __TURBOPACK__imported__module__721833__["k"]({
                        message: "SSE stream ended without a data event",
                        url,
                        requestBodyValues,
                        statusCode: response.status
                    });
                    if (!parseResult.success) throw new __TURBOPACK__imported__module__721833__["k"]({
                        message: "Failed to parse video SSE event",
                        cause: parseResult.error,
                        url,
                        requestBodyValues,
                        statusCode: response.status
                    });
                    const event = parseResult.value;
                    if (event.type === "error") throw new __TURBOPACK__imported__module__721833__["k"]({
                        message: event.message,
                        statusCode: event.statusCode,
                        url,
                        requestBodyValues,
                        responseHeaders: Object.fromEntries([
                            ...response.headers
                        ]),
                        responseBody: JSON.stringify(event),
                        data: {
                            error: {
                                message: event.message,
                                type: event.errorType,
                                param: event.param
                            }
                        }
                    });
                    return {
                        value: {
                            videos: event.videos,
                            warnings: event.warnings,
                            providerMetadata: event.providerMetadata
                        },
                        responseHeaders: Object.fromEntries([
                            ...response.headers
                        ])
                    };
                },
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                videos: responseBody.videos,
                warnings: responseBody.warnings ?? [],
                providerMetadata: responseBody.providerMetadata ?? void 0,
                response: {
                    timestamp: /* @__PURE__ */ new Date(),
                    modelId: this.modelId,
                    headers: responseHeaders
                }
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    async handleWebhookOption({ webhook }) {
        const { url, received } = await webhook();
        return {
            webhookUrl: url,
            received
        };
    }
    async doStart(options) {
        const { headers, abortSignal, webhookUrl } = options;
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getStartUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: withGatewayRequestTelemetryRedaction({
                    ...this.buildRequestBody(options),
                    ...webhookUrl && {
                        callbackUrl: webhookUrl
                    }
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayVideoStartResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                operation: responseBody.operation,
                warnings: responseBody.warnings ?? [],
                providerMetadata: responseBody.providerMetadata ?? void 0,
                response: {
                    timestamp: /* @__PURE__ */ new Date(),
                    modelId: this.modelId,
                    headers: responseHeaders
                }
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    async doStatus({ operation, abortSignal, headers }) {
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getStatusUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: {
                    operation
                },
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayVideoStatusResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            const response = {
                timestamp: /* @__PURE__ */ new Date(),
                modelId: this.modelId,
                headers: responseHeaders
            };
            if (responseBody.status === "completed") return {
                status: "completed",
                videos: responseBody.videos,
                warnings: responseBody.warnings ?? [],
                providerMetadata: responseBody.providerMetadata ?? void 0,
                response
            };
            if (responseBody.status === "error") return {
                status: "error",
                error: responseBody.error,
                providerMetadata: responseBody.providerMetadata ?? void 0,
                response
            };
            if (responseBody.status === "cancelled") return {
                status: "error",
                error: "Video generation was cancelled.",
                providerMetadata: responseBody.providerMetadata ?? void 0,
                response
            };
            return {
                status: "pending",
                warnings: responseBody.warnings ?? [],
                providerMetadata: responseBody.providerMetadata ?? void 0,
                response
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    buildRequestBody({ prompt, n, aspectRatio, resolution, duration, fps, seed, generateAudio, image, frameImages, inputReferences, providerOptions }) {
        return {
            prompt,
            n,
            ...aspectRatio && {
                aspectRatio
            },
            ...resolution && {
                resolution
            },
            ...duration && {
                duration
            },
            ...fps && {
                fps
            },
            ...seed != null && {
                seed
            },
            ...generateAudio !== void 0 && {
                generateAudio
            },
            ...providerOptions && {
                providerOptions
            },
            ...image && {
                image: maybeEncodeVideoFile(image)
            },
            ...frameImages && {
                frameImages: frameImages.map((frame)=>({
                        ...frame,
                        image: maybeEncodeVideoFile(frame.image)
                    }))
            },
            ...inputReferences && {
                inputReferences: inputReferences.map((reference)=>maybeEncodeVideoFile(reference))
            }
        };
    }
    getUrl() {
        return `${this.config.baseURL}/video-model`;
    }
    getStartUrl() {
        return `${this.config.baseURL}/video-model/start`;
    }
    getStatusUrl() {
        return `${this.config.baseURL}/video-model/status`;
    }
    getModelConfigHeaders() {
        return {
            "ai-video-model-specification-version": "4",
            "ai-model-id": this.modelId
        };
    }
};
function maybeEncodeVideoFile(file) {
    if (file.type === "file" && file.data instanceof Uint8Array) return {
        ...file,
        data: (0, __TURBOPACK__imported__module__122199__["t7"])(file.data)
    };
    return file;
}
const providerMetadataEntrySchema$2 = ()=>z.catchall(z.object({
        videos: z.optional(z.array(z.unknown()))
    }), z.unknown());
const gatewayVideoDataSchema = ()=>z.union([
        z.object({
            type: z.literal("uploaded"),
            mediaType: z.string()
        }),
        z.object({
            type: z.literal("url"),
            url: z.string(),
            mediaType: z.string()
        }),
        z.object({
            type: z.literal("base64"),
            data: z.string(),
            mediaType: z.string()
        })
    ]);
const gatewayVideoWarningSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("unsupported"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("compatibility"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("deprecated"),
            setting: z.string(),
            message: z.string()
        }),
        z.object({
            type: z.literal("other"),
            message: z.string()
        })
    ]);
const gatewayVideoEventSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.discriminatedUnion("type", [
        z.object({
            type: z.literal("result"),
            videos: z.array(gatewayVideoDataSchema()),
            warnings: z.optional(z.array(gatewayVideoWarningSchema())),
            providerMetadata: z.optional(z.record(z.string(), providerMetadataEntrySchema$2()))
        }),
        z.object({
            type: z.literal("error"),
            message: z.string(),
            errorType: z.string(),
            statusCode: z.number(),
            param: z.nullable(z.unknown())
        })
    ])));
const gatewayVideoStartResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        operation: z.unknown(),
        warnings: z.nullish(z.array(gatewayVideoWarningSchema())),
        providerMetadata: z.nullish(z.record(z.string(), providerMetadataEntrySchema$2()))
    })));
const gatewayVideoStatusResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.discriminatedUnion("status", [
        z.object({
            status: z.literal("pending"),
            warnings: z.nullish(z.array(gatewayVideoWarningSchema())),
            providerMetadata: z.nullish(z.record(z.string(), providerMetadataEntrySchema$2()))
        }),
        z.object({
            status: z.literal("completed"),
            videos: z.array(gatewayVideoDataSchema()),
            warnings: z.nullish(z.array(gatewayVideoWarningSchema())),
            providerMetadata: z.nullish(z.record(z.string(), providerMetadataEntrySchema$2()))
        }),
        z.object({
            status: z.literal("error"),
            error: z.string(),
            providerMetadata: z.nullish(z.record(z.string(), providerMetadataEntrySchema$2()))
        }),
        z.object({
            status: z.literal("cancelled"),
            providerMetadata: z.nullish(z.record(z.string(), providerMetadataEntrySchema$2()))
        })
    ])));
const gatewayDecisionProviderOptionsSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.catchall(z.object({
        models: z.optional(gatewayModelFallbacksSchema())
    }), z.unknown())));
const probabilitySchema = ()=>z.number().check(z.minimum(0)).check(z.maximum(1));
const questionSchema = ()=>z.string().check(z.minLength(1)).check(z.maxLength(256));
const directConditionSchema = ()=>z.union([
        z.catchall(z.object({
            question: z.optional(questionSchema()),
            confidenceBelow: probabilitySchema()
        }), z.never()),
        z.catchall(z.object({
            question: z.optional(questionSchema()),
            probabilityBetween: z.array(probabilitySchema()).check(z.length(2)).check(z.refine(([minimum, maximum])=>minimum <= maximum, {
                message: "probabilityBetween minimum must be less than or equal to maximum"
            }))
        }), z.never())
    ]);
const groupBeyondMaxDepthSchema = ()=>z.union([
        z.object({
            any: z.unknown()
        }),
        z.object({
            all: z.unknown()
        }),
        z.object({
            atLeast: z.unknown()
        })
    ]).check((context)=>{
        context.issues.push({
            input: context.value,
            continue: true,
            code: "custom",
            message: `conditions can be nested at most 5 levels deep`
        });
    });
const conditionalModelFallbackSchema = ()=>z.catchall(z.object({
        model: z.string().check(z.minLength(1)),
        when: conditionSchema(1)
    }), z.never());
const gatewayModelFallbacksSchema = ()=>z.array(z.union([
        z.string(),
        conditionalModelFallbackSchema()
    ])).check((context)=>{
        const conditionalIndexes = context.value.flatMap((entry, index)=>typeof entry === "string" ? [] : [
                index
            ]);
        if (conditionalIndexes.length > 1) context.issues.push({
            input: context.value,
            continue: true,
            code: "custom",
            message: "models supports at most one conditional decision fallback"
        });
        if (conditionalIndexes[0] !== void 0 && conditionalIndexes[0] !== 0) context.issues.push({
            input: context.value,
            continue: true,
            code: "custom",
            message: "a conditional decision fallback must be the first models entry",
            path: [
                conditionalIndexes[0]
            ]
        });
    });
function conditionSchema(depth) {
    if (depth === 5) return z.union([
        directConditionSchema(),
        groupBeyondMaxDepthSchema()
    ]);
    const childConditionSchema = conditionSchema(depth + 1);
    const conditionListSchema = z.array(childConditionSchema).check(z.minLength(1)).check(z.maxLength(20));
    return z.union([
        directConditionSchema(),
        z.catchall(z.object({
            any: conditionListSchema
        }), z.never()),
        z.catchall(z.object({
            all: conditionListSchema
        }), z.never()),
        z.catchall(z.object({
            atLeast: z.catchall(z.object({
                count: z.number().check(z.int()).check(z.minimum(1)),
                conditions: conditionListSchema
            }), z.never()).check(z.refine(({ count, conditions })=>count <= conditions.length, {
                message: "atLeast count cannot exceed the number of conditions",
                path: [
                    "count"
                ]
            }))
        }), z.never())
    ]);
}
//#endregion
//#region src/gateway-warning-schema.ts
const gatewayWarningSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("unsupported"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("compatibility"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("deprecated"),
            setting: z.string(),
            message: z.string()
        }),
        z.object({
            type: z.literal("other"),
            message: z.string()
        })
    ]);
//#endregion
//#region src/to-gateway-state-parts.ts
/** Converts inline file bytes to base64 and rejects file data that cannot be sent. */ function toGatewayStateParts({ state, modelType, allowReferences = false }) {
    return state.map((part)=>{
        if (part.type !== "file") return part;
        if (allowReferences && part.data.type === "reference") return part;
        if (part.data.type !== "data") throw new __TURBOPACK__imported__module__721833__["E"]({
            functionality: `Gateway ${modelType} file input: ${part.data.type} data`
        });
        const { data } = part.data;
        return {
            ...part,
            data: {
                type: "data",
                data: typeof data === "string" ? data : (0, __TURBOPACK__imported__module__122199__["t7"])(data)
            }
        };
    });
}
//#endregion
//#region src/gateway-decision-model.ts
var GatewayDecisionModel = class {
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
        this.supportedQuestionTypes = [
            "choice",
            "score",
            "boolean"
        ];
    }
    get provider() {
        return this.config.provider;
    }
    /** @deprecated Use `doDecide` instead. */ doEvaluate(options) {
        return this.doDecide(options);
    }
    async doDecide({ state, questions, maxOutputTokens, reasoning, headers, abortSignal, providerOptions }) {
        const stateParts = toGatewayStateParts({
            state,
            modelType: "decision"
        });
        const gatewayOptions = await (0, __TURBOPACK__imported__module__122199__["Wv"])({
            provider: "gateway",
            providerOptions,
            schema: gatewayDecisionProviderOptionsSchema
        });
        const validatedProviderOptions = gatewayOptions == null ? providerOptions : {
            ...providerOptions,
            gateway: gatewayOptions
        };
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody, rawValue } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: withGatewayRequestTelemetryRedaction({
                    stateParts,
                    questions,
                    maxOutputTokens,
                    reasoning,
                    ...validatedProviderOptions ? {
                        providerOptions: validatedProviderOptions
                    } : {}
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayDecisionResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                answers: responseBody.answers,
                ...responseBody.rounding ? {
                    rounding: responseBody.rounding
                } : {},
                ...responseBody.usage ? {
                    usage: responseBody.usage
                } : {},
                warnings: responseBody.warnings ?? [],
                providerMetadata: responseBody.providerMetadata,
                response: {
                    modelId: responseBody.model ?? this.modelId,
                    headers: responseHeaders,
                    body: rawValue
                }
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    getUrl() {
        return `${this.config.baseURL}/decision-model`;
    }
    getModelConfigHeaders() {
        return {
            "ai-decision-model-specification-version": "4",
            "ai-model-id": this.modelId
        };
    }
};
const gatewayDecisionAnswerSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("choice"),
            choice: z.string(),
            probabilities: z.optional(z.record(z.string(), z.number()))
        }),
        z.object({
            type: z.literal("score"),
            score: z.number(),
            probabilities: z.optional(z.record(z.string(), z.number()))
        }),
        z.object({
            type: z.literal("boolean"),
            probability: z.number()
        }),
        z.object({
            type: z.literal("refusal")
        })
    ]);
const gatewayDecisionResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        answers: z.record(z.string(), gatewayDecisionAnswerSchema()),
        model: z.optional(z.string()),
        rounding: z.optional(z.object({
            probabilityDecimals: z.optional(z.number()),
            scoreDecimals: z.optional(z.number())
        })),
        usage: z.optional(z.object({
            inputTokens: z.optional(z.number()),
            outputTokens: z.optional(z.number())
        })),
        warnings: z.optional(z.array(gatewayWarningSchema())),
        providerMetadata: z.optional(z.record(z.string(), z.record(z.string(), z.unknown())))
    })));
//#endregion
//#region src/gateway-extraction-model.ts
var GatewayExtractionModel = class {
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
        this.supportedFieldTypes = [
            "text",
            "number",
            "date",
            "time",
            "datetime",
            "duration",
            "list"
        ];
    }
    get provider() {
        return this.config.provider;
    }
    async doExtract({ state, fields, referenceDate, maxOutputTokens, reasoning, headers, abortSignal, providerOptions }) {
        const stateParts = toGatewayStateParts({
            state,
            modelType: "extraction",
            allowReferences: true
        });
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody, rawValue } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: withGatewayRequestTelemetryRedaction({
                    stateParts,
                    fields,
                    referenceDate,
                    maxOutputTokens,
                    reasoning,
                    ...providerOptions ? {
                        providerOptions
                    } : {}
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayExtractionResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                answers: omitNulls(responseBody.answers),
                ...responseBody.usage ? {
                    usage: {
                        inputTokens: responseBody.usage.inputTokens ?? void 0,
                        outputTokens: responseBody.usage.outputTokens ?? void 0
                    }
                } : {},
                warnings: responseBody.warnings ?? [],
                providerMetadata: responseBody.providerMetadata ?? void 0,
                response: {
                    modelId: responseBody.model ?? this.modelId,
                    headers: responseHeaders,
                    body: rawValue
                }
            };
        } catch (error) {
            const unsupportedField = await getUnsupportedField(error);
            if (unsupportedField != null) throw new __TURBOPACK__imported__module__721833__["X"]({
                ...unsupportedField,
                provider: this.provider,
                modelId: this.modelId
            });
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    getUrl() {
        return `${this.config.baseURL}/extraction-model`;
    }
    getModelConfigHeaders() {
        return {
            "ai-extraction-model-specification-version": "4",
            "ai-model-id": this.modelId
        };
    }
};
const gatewayExtractionSourceSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("text"),
            part: z.number(),
            start: z.number(),
            end: z.number()
        }),
        z.object({
            type: z.literal("file"),
            part: z.number()
        })
    ]);
const stringAnswerSchema = (type)=>z.object({
        type: z.literal(type),
        value: z.nullable(z.string()),
        guess: z.nullish(z.string()),
        pNull: z.nullish(z.number()),
        confidence: z.nullish(z.number()),
        source: z.nullish(gatewayExtractionSourceSchema())
    });
const numberAnswerSchema = (type)=>z.object({
        type: z.literal(type),
        value: z.nullable(z.number()),
        guess: z.nullish(z.number()),
        pNull: z.nullish(z.number()),
        confidence: z.nullish(z.number()),
        source: z.nullish(gatewayExtractionSourceSchema())
    });
const gatewayExtractionAnswerSchema = ()=>z.discriminatedUnion("type", [
        stringAnswerSchema("text"),
        numberAnswerSchema("number"),
        stringAnswerSchema("date"),
        stringAnswerSchema("time"),
        stringAnswerSchema("datetime"),
        numberAnswerSchema("duration"),
        z.object({
            type: z.literal("list"),
            value: z.nullable(z.union([
                z.array(z.string()),
                z.array(z.number())
            ])),
            pNull: z.nullish(z.number()),
            confidence: z.nullish(z.number()),
            items: z.nullish(z.array(z.object({
                confidence: z.nullish(z.number()),
                source: z.nullish(gatewayExtractionSourceSchema())
            })))
        }),
        z.object({
            type: z.literal("refusal")
        })
    ]);
const gatewayExtractionWarningSchema = ()=>z.union([
        gatewayWarningSchema(),
        z.pipe(z.unknown(), z.transform((warning)=>({
                type: "other",
                message: `Unknown warning: ${JSON.stringify(warning)}`
            })))
    ]);
const gatewayExtractionResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        answers: z.record(z.string(), gatewayExtractionAnswerSchema()),
        model: z.nullish(z.string()),
        usage: z.nullish(z.object({
            inputTokens: z.nullish(z.number()),
            outputTokens: z.nullish(z.number())
        })),
        warnings: z.nullish(z.array(gatewayExtractionWarningSchema())),
        providerMetadata: z.nullish(z.record(z.string(), z.record(z.string(), z.unknown())))
    })));
const gatewayUnsupportedFieldErrorSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        error: z.object({
            type: z.literal("invalid_request_error"),
            param: z.object({
                name: z.literal("AI_ExtractionUnsupportedFieldTypeError"),
                fieldId: z.string(),
                fieldType: z.string()
            })
        })
    })));
/** Reads the field from the gateway's unsupported field type response. */ async function getUnsupportedField(error) {
    if (!__TURBOPACK__imported__module__721833__["k"].isInstance(error)) return void 0;
    const result = await (0, __TURBOPACK__imported__module__122199__["RO"])({
        value: extractApiCallResponse(error),
        schema: gatewayUnsupportedFieldErrorSchema
    });
    if (!result.success) return void 0;
    const { fieldId, fieldType } = result.value.error.param;
    return {
        fieldId,
        fieldType
    };
}
/** Drops `null` optional fields, which the specification leaves out. */ function omitNulls(value) {
    if (Array.isArray(value)) return value.map(omitNulls);
    if (value == null || typeof value !== "object") return value;
    return Object.fromEntries(Object.entries(value).filter(([key, entry])=>entry !== null || key === "value").map(([key, entry])=>[
            key,
            omitNulls(entry)
        ]));
}
//#endregion
//#region src/gateway-reranking-model.ts
var GatewayRerankingModel = class {
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
    }
    get provider() {
        return this.config.provider;
    }
    async doRerank({ documents, query, topN, headers, abortSignal, providerOptions }) {
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody, rawValue } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: withGatewayRequestTelemetryRedaction({
                    documents,
                    query,
                    ...topN != null ? {
                        topN
                    } : {},
                    ...providerOptions ? {
                        providerOptions
                    } : {}
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayRerankingResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                ranking: responseBody.ranking,
                providerMetadata: responseBody.providerMetadata,
                response: {
                    headers: responseHeaders,
                    body: rawValue
                },
                warnings: responseBody.warnings ?? []
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    getUrl() {
        return `${this.config.baseURL}/reranking-model`;
    }
    getModelConfigHeaders() {
        return {
            "ai-reranking-model-specification-version": "4",
            "ai-model-id": this.modelId
        };
    }
};
const gatewayRerankingWarningSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("unsupported"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("compatibility"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("deprecated"),
            setting: z.string(),
            message: z.string()
        }),
        z.object({
            type: z.literal("other"),
            message: z.string()
        })
    ]);
const gatewayRerankingResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        ranking: z.array(z.object({
            index: z.number(),
            relevanceScore: z.number()
        })),
        warnings: z.optional(z.array(gatewayRerankingWarningSchema())),
        providerMetadata: z.optional(z.record(z.string(), z.record(z.string(), z.unknown())))
    })));
//#endregion
//#region src/gateway-stream-errors.ts
/**
* `asGatewayError` is async while the WebSocket event handlers are
* synchronous, hence this helper.
*/ async function errorControllerWithGatewayError(controller, error, authMethod) {
    controller.error(await asGatewayError(error, authMethod).catch((error)=>error));
}
/**
* Extract a human-readable message from an `error` stream part's payload for
* the terminal close error.
*/ function getServerErrorMessage(error) {
    if (error != null && typeof error === "object" && "message" in error && typeof error.message === "string") return error.message;
    return (0, __TURBOPACK__imported__module__721833__["Z"])(error);
}
/** Canonical status codes for server error-part types (no HTTP status exists on the WebSocket). */ const SERVER_ERROR_STATUS_CODES = {
    authentication_error: 401,
    failed_dependency: 424,
    forbidden: 403,
    internal_server_error: 500,
    invalid_request_error: 400,
    model_not_found: 404,
    rate_limit_exceeded: 429
};
/**
* Maps a server error-part payload (`{ message, type }`) to the public
* Gateway error class for its type; unknown shapes keep the generic message.
*/ async function createErrorFromServerErrorPart(error, authMethod, streamLabel = "transcription") {
    if (typeof error === "object" && error != null && "message" in error && typeof error.message === "string" && "type" in error && typeof error.type === "string" && error.type in SERVER_ERROR_STATUS_CODES) return createGatewayErrorFromResponse({
        response: {
            error: {
                message: error.message,
                type: error.type
            }
        },
        statusCode: SERVER_ERROR_STATUS_CODES[error.type],
        authMethod
    });
    return /* @__PURE__ */ new Error(`AI Gateway ${streamLabel} stream failed: ${getServerErrorMessage(error)}`);
}
//#endregion
//#region src/gateway-transcription-model.ts
var GatewayTranscriptionModel = class {
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
    }
    get provider() {
        return this.config.provider;
    }
    async doGenerate({ audio, mediaType, providerOptions, timestampGranularities, headers, abortSignal }) {
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody, rawValue } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: withGatewayRequestTelemetryRedaction({
                    audio: audio instanceof Uint8Array ? (0, __TURBOPACK__imported__module__122199__["t7"])(audio) : audio,
                    mediaType,
                    ...providerOptions && {
                        providerOptions
                    }
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayTranscriptionResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            const warnings = [
                ...responseBody.warnings ?? []
            ];
            if (timestampGranularities?.length) warnings.push({
                type: "unsupported",
                feature: "timestampGranularities",
                details: "The AI Gateway adapter does not forward the shared timestampGranularities option."
            });
            if (isXaiTranscriptionModel(this.modelId) && requestsXaiDiarization(providerOptions) && !containsSpeaker(rawValue)) warnings.push({
                type: "unsupported",
                feature: "providerOptions.xai.diarize",
                details: "AI Gateway does not currently expose xAI speaker diarization metadata."
            });
            return {
                text: responseBody.text,
                segments: responseBody.segments ?? [],
                ...responseBody.words != null && {
                    words: responseBody.words
                },
                language: responseBody.language ?? void 0,
                durationInSeconds: responseBody.durationInSeconds ?? void 0,
                warnings,
                ...responseBody.usage != null && {
                    usage: responseBody.usage
                },
                providerMetadata: responseBody.providerMetadata,
                response: {
                    timestamp: /* @__PURE__ */ new Date(),
                    modelId: this.modelId,
                    headers: responseHeaders,
                    body: rawValue
                }
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    async doStream(options) {
        const currentDate = this.config._internal?.currentDate?.() ?? /* @__PURE__ */ new Date();
        const headers = (0, __TURBOPACK__imported__module__122199__["qm"])(await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers ?? {}), options.headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders));
        const authMethod = await parseAuthMethod(headers);
        const startFrame = withGatewayRequestTelemetryRedaction({
            type: __TURBOPACK__imported__module__122199__["pk"],
            inputAudioFormat: options.inputAudioFormat,
            ...options.providerOptions != null && {
                providerOptions: options.providerOptions
            },
            ...options.includeRawChunks != null && {
                includeRawChunks: options.includeRawChunks
            }
        });
        return {
            stream: createGatewayTranscriptionStream({
                webSocket: this.config.webSocket,
                url: toGatewayTranscriptionUrl(this.config.baseURL, this.modelId),
                protocols: getProtocolsFromHeaders(headers),
                headers,
                startFrame,
                audio: options.audio,
                abortSignal: options.abortSignal,
                authMethod
            }),
            request: {
                body: startFrame
            },
            response: {
                timestamp: currentDate,
                modelId: this.modelId
            }
        };
    }
    getUrl() {
        return `${this.config.baseURL}/transcription-model`;
    }
    getModelConfigHeaders() {
        return {
            "ai-transcription-model-specification-version": "4",
            "ai-model-id": this.modelId
        };
    }
};
function isXaiTranscriptionModel(modelId) {
    return modelId.startsWith("spacexai/") || modelId.startsWith("xai/");
}
function requestsXaiDiarization(providerOptions) {
    return providerOptions?.xai?.diarize === true || providerOptions?.spacexai?.diarize === true;
}
function containsSpeaker(value) {
    if (Array.isArray(value)) return value.some(containsSpeaker);
    if (value == null || typeof value !== "object") return false;
    return Object.entries(value).some(([key, nestedValue])=>key === "speaker" && nestedValue != null || containsSpeaker(nestedValue));
}
/**
* Gateway streaming transcription WebSocket URL: HTTP(S) base upgraded to
* WS(S), model id in `?ai-model-id=` (browser `WebSocket` cannot set headers;
* slash-safe for qualified ids like `openai/gpt-realtime-whisper`).
*/ function toGatewayTranscriptionUrl(baseURL, modelId) {
    const url = new URL(`${baseURL.replace(/^http/, "ws")}/transcription-model`);
    url.searchParams.set("ai-model-id", modelId);
    return url.toString();
}
/**
* Auth-carrying subprotocols from the resolved request headers (bearer token
* + optional team scope). Native `WebSocket` cannot send headers, so auth
* rides the `Sec-WebSocket-Protocol` handshake. Header lookups are
* case-insensitive because `combineHeaders` does not normalize casing and
* callers can pass arbitrary casing via the `headers` option.
*/ function getProtocolsFromHeaders(headers, { marker = GATEWAY_TRANSCRIPTION_SUBPROTOCOL, getProtocols = getGatewayTranscriptionProtocols } = {}) {
    const normalizedHeaders = (0, __TURBOPACK__imported__module__122199__["n2"])(headers);
    const authorization = normalizedHeaders.authorization;
    const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : void 0;
    return token == null ? [
        marker
    ] : getProtocols(token, {
        teamIdOrSlug: normalizedHeaders[VERCEL_AI_GATEWAY_TEAM_HEADER]
    });
}
/** Audio frames stay under server frame-size limits (envelope rule 7). */ const MAX_AUDIO_FRAME_BYTES = 65536;
function createGatewayTranscriptionStream({ webSocket, url, protocols, headers, startFrame, audio, abortSignal, authMethod }) {
    let finished = false;
    let cleanup = ()=>{};
    return new ReadableStream({
        start: (controller)=>{
            let audioReader;
            let hasServerErrorPart = false;
            let lastServerError;
            let audioStopped = false;
            let connection;
            cleanup = (closeCode)=>{
                if (audioReader != null) audioReader.cancel().catch(()=>{});
                else audio.cancel().catch(()=>{});
                connection?.close(closeCode);
            };
            const stopAudio = ()=>{
                audioStopped = true;
                if (audioReader != null) {
                    audioReader.cancel().catch(()=>{});
                    audioReader = void 0;
                } else audio.cancel().catch(()=>{});
            };
            const finishWithError = (error)=>{
                if (finished) return;
                finished = true;
                cleanup();
                errorControllerWithGatewayError(controller, error, authMethod);
            };
            const sendAudio = async (socket)=>{
                const reader = audio.getReader();
                audioReader = reader;
                try {
                    while(true){
                        const { done, value } = await reader.read();
                        if (done || finished) break;
                        const bytes = typeof value === "string" ? (0, __TURBOPACK__imported__module__122199__["d_"])(value) : value;
                        for(let offset = 0; offset < bytes.length; offset += MAX_AUDIO_FRAME_BYTES){
                            if (finished) break;
                            socket.send(bytes.subarray(offset, offset + MAX_AUDIO_FRAME_BYTES));
                            await (0, __TURBOPACK__imported__module__122199__["zc"])(socket);
                        }
                    }
                } finally{
                    reader.releaseLock();
                    if (audioReader === reader) audioReader = void 0;
                }
                if (!finished && !audioStopped) socket.send(JSON.stringify({
                    type: __TURBOPACK__imported__module__122199__["zm"]
                }));
            };
            connection = (0, __TURBOPACK__imported__module__122199__["Sd"])({
                url,
                protocols,
                headers,
                webSocket,
                abortSignal,
                onAbort: (reason)=>{
                    if (finished) return;
                    finished = true;
                    cleanup();
                    controller.error(reason);
                },
                onProcessingError: finishWithError,
                onOpen: (socket)=>{
                    socket.send(JSON.stringify(startFrame));
                    sendAudio(socket).catch(finishWithError);
                },
                onMessageText: (text)=>{
                    if (finished) return;
                    const part = (0, __TURBOPACK__imported__module__122199__["KA"])(text);
                    if (part == null) return;
                    if (part.type === "finish") {
                        finished = true;
                        controller.enqueue(part);
                        controller.close();
                        cleanup(1e3);
                        return;
                    }
                    if (part.type === "error") {
                        hasServerErrorPart = true;
                        lastServerError = part.error;
                        stopAudio();
                    }
                    controller.enqueue(part);
                },
                onSocketError: ()=>{
                    finishWithError(/* @__PURE__ */ new Error("Connection error on AI Gateway transcription stream"));
                },
                onClose: ()=>{
                    if (hasServerErrorPart) {
                        if (finished) return;
                        createErrorFromServerErrorPart(lastServerError, authMethod).then(finishWithError);
                        return;
                    }
                    finishWithError(/* @__PURE__ */ new Error("AI Gateway transcription stream closed before a finish part was received"));
                }
            });
        },
        cancel: ()=>{
            if (finished) return;
            finished = true;
            cleanup();
        }
    });
}
const providerMetadataEntrySchema$1 = ()=>z.catchall(z.object({}), z.unknown());
const gatewayTranscriptionWarningSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("unsupported"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("compatibility"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("deprecated"),
            setting: z.string(),
            message: z.string()
        }),
        z.object({
            type: z.literal("other"),
            message: z.string()
        })
    ]);
const gatewayTranscriptionResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        text: z.string(),
        segments: z.optional(z.array(z.object({
            text: z.string(),
            startSecond: z.number(),
            endSecond: z.number()
        }))),
        words: z.nullish(z.array(z.object({
            text: z.string(),
            startSecond: z.number(),
            endSecond: z.number()
        }))),
        language: z.nullish(z.string()),
        durationInSeconds: z.nullish(z.number()),
        warnings: z.optional(z.array(gatewayTranscriptionWarningSchema())),
        usage: z.optional(z.record(z.string(), z.json())),
        providerMetadata: z.optional(z.record(z.string(), providerMetadataEntrySchema$1()))
    })));
//#endregion
//#region src/gateway-speech-model.ts
var GatewaySpeechModel = class {
    constructor(modelId, config){
        this.modelId = modelId;
        this.config = config;
        this.specificationVersion = "v4";
    }
    get provider() {
        return this.config.provider;
    }
    async doGenerate({ text, voice, outputFormat, instructions, speed, language, providerOptions, headers, abortSignal }) {
        const resolvedHeaders = this.config.headers ? await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers) : void 0;
        try {
            const { responseHeaders, value: responseBody, rawValue } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url: this.getUrl(),
                headers: (0, __TURBOPACK__imported__module__122199__["qm"])(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders)),
                body: withGatewayRequestTelemetryRedaction({
                    text,
                    ...voice && {
                        voice
                    },
                    ...outputFormat && {
                        outputFormat
                    },
                    ...instructions && {
                        instructions
                    },
                    ...speed != null && {
                        speed
                    },
                    ...language && {
                        language
                    },
                    ...providerOptions && {
                        providerOptions
                    }
                }),
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewaySpeechResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                ...abortSignal && {
                    abortSignal
                },
                fetch: this.config.fetch
            });
            return {
                audio: responseBody.audio,
                warnings: responseBody.warnings ?? [],
                ...responseBody.usage != null && {
                    usage: responseBody.usage
                },
                providerMetadata: responseBody.providerMetadata,
                response: {
                    timestamp: /* @__PURE__ */ new Date(),
                    modelId: this.modelId,
                    headers: responseHeaders,
                    body: rawValue
                }
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        }
    }
    async doStream(options) {
        const currentDate = this.config._internal?.currentDate?.() ?? /* @__PURE__ */ new Date();
        const headers = (0, __TURBOPACK__imported__module__122199__["qm"])(await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.headers ?? {}), options.headers ?? {}, this.getModelConfigHeaders(), await (0, __TURBOPACK__imported__module__122199__["R3"])(this.config.o11yHeaders));
        const authMethod = await parseAuthMethod(headers);
        const startFrame = withGatewayRequestTelemetryRedaction({
            type: __TURBOPACK__imported__module__122199__["W_"],
            ...options.voice != null && {
                voice: options.voice
            },
            ...options.outputFormat != null && {
                outputFormat: options.outputFormat
            },
            ...options.instructions != null && {
                instructions: options.instructions
            },
            ...options.speed != null && {
                speed: options.speed
            },
            ...options.language != null && {
                language: options.language
            },
            ...options.providerOptions != null && {
                providerOptions: options.providerOptions
            },
            ...options.includeRawChunks != null && {
                includeRawChunks: options.includeRawChunks
            }
        });
        return {
            stream: createGatewaySpeechStream({
                webSocket: this.config.webSocket,
                url: toGatewaySpeechUrl(this.config.baseURL, this.modelId),
                protocols: getProtocolsFromHeaders(headers, {
                    marker: GATEWAY_SPEECH_SUBPROTOCOL,
                    getProtocols: getGatewaySpeechProtocols
                }),
                headers,
                startFrame,
                text: options.text,
                abortSignal: options.abortSignal,
                authMethod
            }),
            request: {
                body: startFrame
            },
            response: {
                timestamp: currentDate,
                modelId: this.modelId
            }
        };
    }
    getUrl() {
        return `${this.config.baseURL}/speech-model`;
    }
    getModelConfigHeaders() {
        return {
            "ai-speech-model-specification-version": "4",
            "ai-model-id": this.modelId
        };
    }
};
/**
* Gateway streaming speech WebSocket URL: HTTP(S) base upgraded to WS(S),
* model id in `?ai-model-id=` (browser `WebSocket` cannot set headers).
*/ function toGatewaySpeechUrl(baseURL, modelId) {
    const url = new URL(`${baseURL.replace(/^http/, "ws")}/speech-model`);
    url.searchParams.set("ai-model-id", modelId);
    return url.toString();
}
/**
* Keeps text-delta frames under 64 KiB (envelope rule 7) even when JSON
* escapes every code unit as `\uXXXX`.
*/ const MAX_TEXT_DELTA_CODE_UNITS = 8192;
/**
* Splits a long text delta into pieces of at most `MAX_TEXT_DELTA_CODE_UNITS`
* UTF-16 code units without separating a surrogate pair.
*/ function splitTextDelta(delta) {
    const pieces = [];
    let offset = 0;
    while(offset < delta.length){
        let end = Math.min(offset + MAX_TEXT_DELTA_CODE_UNITS, delta.length);
        const lastCodeUnit = delta.charCodeAt(end - 1);
        if (end < delta.length && lastCodeUnit >= 55296 && lastCodeUnit <= 56319) end--;
        pieces.push(delta.slice(offset, end));
        offset = end;
    }
    return pieces;
}
function createGatewaySpeechStream({ webSocket, url, protocols, headers, startFrame, text, abortSignal, authMethod }) {
    let finished = false;
    let cleanup = ()=>{};
    return new ReadableStream({
        start: (controller)=>{
            let textReader;
            let hasServerErrorPart = false;
            let lastServerError;
            let textStopped = false;
            let connection;
            const cancelText = ()=>{
                if (textReader != null) {
                    textReader.cancel().catch(()=>{});
                    textReader = void 0;
                } else text.cancel().catch(()=>{});
            };
            cleanup = (closeCode)=>{
                cancelText();
                connection?.close(closeCode);
            };
            const finishWithError = (error)=>{
                if (finished) return;
                finished = true;
                cleanup();
                errorControllerWithGatewayError(controller, error, authMethod);
            };
            const sendText = async (socket)=>{
                const reader = text.getReader();
                textReader = reader;
                try {
                    while(true){
                        const { done, value } = await reader.read();
                        if (done || finished || textStopped) break;
                        let first = true;
                        const pieces = splitTextDelta(value.text);
                        if (pieces.length === 0 && (value.voice != null || value.providerOptions != null)) pieces.push("");
                        for (const delta of pieces){
                            if (finished || textStopped) break;
                            const frame = {
                                type: __TURBOPACK__imported__module__122199__["HW"],
                                delta,
                                ...value.voice != null && {
                                    voice: value.voice
                                },
                                ...first && value.providerOptions != null && {
                                    providerOptions: value.providerOptions
                                }
                            };
                            first = false;
                            socket.send(JSON.stringify(frame));
                            await (0, __TURBOPACK__imported__module__122199__["zc"])(socket);
                        }
                    }
                } finally{
                    reader.releaseLock();
                    if (textReader === reader) textReader = void 0;
                }
                if (!finished && !textStopped) socket.send(JSON.stringify({
                    type: __TURBOPACK__imported__module__122199__["Gg"]
                }));
            };
            connection = (0, __TURBOPACK__imported__module__122199__["Sd"])({
                url,
                protocols,
                headers,
                webSocket,
                abortSignal,
                onAbort: (reason)=>{
                    if (finished) return;
                    finished = true;
                    cleanup();
                    controller.error(reason);
                },
                onProcessingError: finishWithError,
                onOpen: (socket)=>{
                    socket.send(JSON.stringify(startFrame));
                    sendText(socket).catch(finishWithError);
                },
                onMessageText: async (messageText)=>{
                    if (finished) return;
                    const part = (0, __TURBOPACK__imported__module__122199__["D0"])(messageText);
                    if (part == null) return;
                    if (part.type === "finish") {
                        finished = true;
                        controller.enqueue(part);
                        controller.close();
                        cleanup(1e3);
                        return;
                    }
                    if (part.type === "error") {
                        hasServerErrorPart = true;
                        lastServerError = part.error;
                        textStopped = true;
                        cancelText();
                        part.error = await createErrorFromServerErrorPart(part.error, authMethod, "speech");
                        if (finished) return;
                    }
                    controller.enqueue(part);
                },
                onSocketError: ()=>{
                    finishWithError(/* @__PURE__ */ new Error("Connection error on AI Gateway speech stream"));
                },
                onClose: ({ code, reason })=>{
                    if (hasServerErrorPart) {
                        if (finished) return;
                        createErrorFromServerErrorPart(lastServerError, authMethod, "speech").then(finishWithError);
                        return;
                    }
                    finishWithError(/* @__PURE__ */ new Error("AI Gateway speech stream closed before a finish part was received" + (code != null ? ` (code ${code}${reason ? `: ${reason}` : ""})` : "") + "."));
                }
            });
        },
        cancel: ()=>{
            if (finished) return;
            finished = true;
            cleanup();
        }
    });
}
const providerMetadataEntrySchema = ()=>z.catchall(z.object({}), z.unknown());
const gatewaySpeechWarningSchema = ()=>z.discriminatedUnion("type", [
        z.object({
            type: z.literal("unsupported"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("compatibility"),
            feature: z.string(),
            details: z.optional(z.string())
        }),
        z.object({
            type: z.literal("deprecated"),
            setting: z.string(),
            message: z.string()
        }),
        z.object({
            type: z.literal("other"),
            message: z.string()
        })
    ]);
const gatewaySpeechResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        audio: z.string(),
        warnings: z.optional(z.array(gatewaySpeechWarningSchema())),
        usage: z.optional(z.record(z.string(), z.json())),
        providerMetadata: z.optional(z.record(z.string(), providerMetadataEntrySchema()))
    })));
//#endregion
//#region src/gateway-realtime-model-live.ts
const supportedOpenAILiveOptions = /* @__PURE__ */ new Set([
    "delegation",
    "input",
    "store",
    "voice"
]);
const contextChannels = /* @__PURE__ */ new Set([
    "commentary",
    "instructions",
    "thinking"
]);
const supportedSessionSettings = /* @__PURE__ */ new Set([
    "instructions",
    "voice",
    "inputAudioFormat",
    "outputAudioFormat",
    "providerOptions"
]);
/**
* Live model backed by the AI Gateway.
*
* Live is a continuous conversation API: one `session-start` opens the
* session, PCM audio streams in both directions, and `session-close` ends it
* with final usage. The client speaks the Gateway's normalized Live protocol
* on `/v4/ai/live-model`, and the Gateway runs the provider mapping
* server-side, so server events arrive already normalized.
*/ var GatewayRealtimeModelLive = class {
    constructor(modelId, config){
        this.specificationVersion = "v4";
        this.capabilities = {
            conversation: "continuous",
            transports: [
                "websocket"
            ],
            connections: [
                "client-secret-websocket",
                "server-websocket"
            ],
            startup: "session-start",
            finalization: "session-close"
        };
        this.modelId = modelId;
        this.provider = config.provider;
        this.config = config;
    }
    /**
	* Mints a short-lived client secret bound to this Live model. The browser
	* opens the Live WebSocket with it through the `ai-gateway-auth.<token>`
	* subprotocol; the session configuration is sent later in `session-start`.
	*/ async doCreateClientSecret(options) {
        const secret = await this.config.createClientSecret({
            modelId: this.modelId,
            routeKind: "live",
            ...options?.expiresAfterSeconds != null && {
                expiresAfterSeconds: options.expiresAfterSeconds
            }
        });
        return {
            token: secret.token,
            url: toGatewayLiveUrl(this.config.baseURL, this.modelId),
            ...secret.expiresAt != null && {
                expiresAt: secret.expiresAt
            }
        };
    }
    getWebSocketConfig(options) {
        return {
            url: options.url,
            protocols: getGatewayRealtimeProtocols(options.token, {
                teamIdOrSlug: this.config.teamIdOrSlug
            })
        };
    }
    async getServerWebSocketConfig(options) {
        this.assertConversationIntent(options);
        return {
            url: toGatewayLiveUrl(this.config.baseURL, this.modelId),
            headers: (0, __TURBOPACK__imported__module__122199__["bV"])(await this.config.getHeaders())
        };
    }
    parseServerEvent(raw) {
        if (raw == null || typeof raw !== "object" || Array.isArray(raw) || typeof raw.type !== "string") return {
            type: "error",
            code: "invalid_server_event",
            message: "Invalid AI Gateway Live server event.",
            raw
        };
        if (raw.type === "error" && !("raw" in raw)) return {
            ...raw,
            raw
        };
        return raw;
    }
    serializeClientEvent(event, options) {
        this.assertConversationIntent(options);
        const eventId = "eventId" in event && event.eventId != null ? {
            eventId: event.eventId
        } : {};
        switch(event.type){
            case "session-start":
                return {
                    type: "session-start",
                    modelId: this.modelId,
                    config: this.buildSessionConfig(event.config),
                    ...eventId
                };
            case "session-close":
            case "input-audio-mute":
            case "input-audio-unmute":
                return {
                    type: event.type,
                    ...eventId
                };
            case "input-audio-append":
                return {
                    type: "input-audio-append",
                    audio: event.audio,
                    ...eventId
                };
            case "context-append":
                validateContextOptions(event.providerOptions);
                return {
                    type: "context-append",
                    content: event.content,
                    delegationId: event.delegationId,
                    ...event.providerOptions != null && {
                        providerOptions: event.providerOptions
                    },
                    ...eventId
                };
            default:
                throw new __TURBOPACK__imported__module__721833__["E"]({
                    functionality: `AI Gateway Live client event: ${event.type}`
                });
        }
    }
    buildSessionConfig(config, options) {
        this.assertConversationIntent(options);
        for (const [key, value] of Object.entries(config))if (value != null && !supportedSessionSettings.has(key)) throw new __TURBOPACK__imported__module__721833__["E"]({
            functionality: `AI Gateway Live session setting: ${key}`
        });
        validateSessionProviderOptions(config.providerOptions);
        const input = config.inputAudioFormat;
        const output = config.outputAudioFormat;
        for (const [argument, format] of [
            [
                "inputAudioFormat",
                input
            ],
            [
                "outputAudioFormat",
                output
            ]
        ])if (format != null && !isSupportedAudioFormat(format)) throw new __TURBOPACK__imported__module__721833__["E"]({
            functionality: `AI Gateway Live ${argument} ${format.type} at ${format.rate ?? "an unspecified"} Hz; use audio/pcm at 16000 or 24000 Hz, or audio/pcma or audio/pcmu at 8000 Hz`
        });
        if (input != null && output != null && (input.type !== output.type || input.rate !== output.rate)) throw new __TURBOPACK__imported__module__721833__["b"]({
            argument: "outputAudioFormat",
            message: "AI Gateway Live requires the same input and output audio format."
        });
        return (0, __TURBOPACK__imported__module__122199__["bV"])(config);
    }
    assertConversationIntent(options) {
        if (options?.intent != null && options.intent !== "conversation") throw new Error(`AI Gateway Live does not support the '${options.intent}' session intent.`);
    }
};
function isRecord(value) {
    return value != null && typeof value === "object" && !Array.isArray(value);
}
/** Gateway options stay service-owned; OpenAI Live options are WebSocket-only. */ function validateSessionProviderOptions(providerOptions) {
    if (providerOptions == null) return;
    if (!isRecord(providerOptions)) throw new __TURBOPACK__imported__module__721833__["b"]({
        argument: "providerOptions",
        message: "providerOptions must be an object."
    });
    for (const [namespace, options] of Object.entries(providerOptions)){
        if (options === void 0) continue;
        if (namespace !== "gateway" && namespace !== "openai") throw new __TURBOPACK__imported__module__721833__["E"]({
            functionality: `AI Gateway Live provider options namespace: ${namespace}`
        });
        if (!isRecord(options)) throw new __TURBOPACK__imported__module__721833__["b"]({
            argument: `providerOptions.${namespace}`,
            message: `providerOptions.${namespace} must be an object.`
        });
    }
    const openai = providerOptions.openai;
    if (!isRecord(openai)) return;
    for (const [key, value] of Object.entries(openai)){
        if (value === void 0) continue;
        if (!supportedOpenAILiveOptions.has(key)) throw new __TURBOPACK__imported__module__721833__["E"]({
            functionality: `AI Gateway Live OpenAI option: ${key}`
        });
        if (key === "delegation" && value !== null && !(hasExactKeys(value, [
            "type"
        ]) && value.type === "client")) throw new __TURBOPACK__imported__module__721833__["E"]({
            functionality: "AI Gateway Live delegation other than { type: \"client\" } or null"
        });
        if (!isValidOpenAILiveOption(key, value)) throw new __TURBOPACK__imported__module__721833__["b"]({
            argument: `providerOptions.openai.${key}`,
            message: openaiLiveOptionMessages[key]
        });
    }
}
const openaiLiveOptionMessages = {
    delegation: "delegation must be { type: \"client\" } or null.",
    input: "input must be at most 128 messages, each { type: \"message\", role, content: [{ type, text }] }.",
    store: "store must be a boolean.",
    voice: "voice must be { id: string } with a nonempty id."
};
function isValidOpenAILiveOption(key, value) {
    switch(key){
        case "delegation":
            return true;
        case "store":
            return typeof value === "boolean";
        case "voice":
            return hasExactKeys(value, [
                "id"
            ]) && typeof value.id === "string" && value.id.length > 0;
        case "input":
            return Array.isArray(value) && value.length <= 128 && Array.from(value).every(isInputMessage);
        default:
            return false;
    }
}
function isInputMessage(message) {
    if (!hasExactKeys(message, [
        "type",
        "role",
        "content"
    ]) || message.type !== "message" || !Array.isArray(message.content) || message.content.length !== 1) return false;
    const [part] = message.content;
    if (!hasExactKeys(part, [
        "type",
        "text"
    ]) || typeof part.text !== "string") return false;
    return message.role === "assistant" ? part.type === "text" || part.type === "output_text" : (message.role === "developer" || message.role === "user") && part.type === "input_text";
}
function hasExactKeys(value, keys) {
    if (!isRecord(value)) return false;
    const present = Object.keys(value).filter((key)=>value[key] !== void 0);
    return present.length === keys.length && keys.every((key)=>present.includes(key));
}
function validateContextOptions(providerOptions) {
    if (providerOptions == null) return;
    if (!(isRecord(providerOptions) && Object.entries(providerOptions).every(([namespace, options])=>options === void 0 || namespace === "openai" && isRecord(options) && Object.entries(options).every(([key, value])=>value === void 0 || key === "channel" && typeof value === "string" && contextChannels.has(value))))) throw new __TURBOPACK__imported__module__721833__["E"]({
        functionality: "AI Gateway Live context options other than openai.channel commentary, instructions, or thinking"
    });
}
function isSupportedAudioFormat(format) {
    return format.type === "audio/pcm" ? format.rate === 16e3 || format.rate === 24e3 : (format.type === "audio/pcma" || format.type === "audio/pcmu") && format.rate === 8e3;
}
/** Live WebSocket URL; the model id rides `?ai-model-id=` like the realtime route. */ function toGatewayLiveUrl(baseURL, modelId) {
    const url = new URL(`${baseURL.replace(/^http/, "ws")}/live-model`);
    url.searchParams.set("ai-model-id", modelId);
    return url.toString();
}
//#endregion
//#region src/gateway-realtime-model.ts
/**
* Realtime model backed by the AI Gateway.
*
* The Gateway normalizes realtime exactly like it normalizes every other
* modality: the client speaks the normalized AI SDK realtime protocol and the
* Gateway translates to and from the upstream provider server-side. This model
* is therefore a thin identity codec over that normalized protocol — only the
* connection and authentication are Gateway-specific.
*/ var GatewayRealtimeModel = class {
    constructor(modelId, config){
        this.specificationVersion = "v4";
        this.capabilities = {
            conversation: "turn-based",
            transports: [
                "websocket"
            ],
            connections: [
                "client-secret-websocket",
                "server-websocket"
            ]
        };
        this.modelId = modelId;
        this.provider = config.provider;
        this.config = config;
    }
    /**
	* Mints a single-use, short-lived client secret (`vcst_`) the browser uses to
	* open the realtime WebSocket without ever holding the long-lived Gateway
	* credential. The customer's server calls this (via
	* `gateway.experimental_realtime.getToken`) and hands the returned token to
	* the browser, which connects with it through the `ai-gateway-auth.<token>`
	* subprotocol. `expiresAfterSeconds` is forwarded to the mint endpoint;
	* `sessionConfig` is intentionally unused here — it is applied later via the
	* normalized `session-update` event.
	*/ async doCreateClientSecret(options) {
        const secret = await this.config.createClientSecret({
            modelId: this.modelId,
            ...options?.expiresAfterSeconds != null && {
                expiresAfterSeconds: options.expiresAfterSeconds
            }
        });
        return {
            token: secret.token,
            url: toGatewayRealtimeUrl(this.config.baseURL, this.modelId),
            ...secret.expiresAt != null && {
                expiresAt: secret.expiresAt
            }
        };
    }
    getWebSocketConfig(options) {
        return {
            url: options.url,
            protocols: getGatewayRealtimeProtocols(options.token, {
                teamIdOrSlug: this.config.teamIdOrSlug
            })
        };
    }
    async getServerWebSocketConfig(options) {
        this.assertConversationIntent(options);
        return {
            url: toGatewayRealtimeUrl(this.config.baseURL, this.modelId),
            headers: (0, __TURBOPACK__imported__module__122199__["bV"])(await this.config.getHeaders())
        };
    }
    assertConversationIntent(options) {
        if (options?.intent != null && options.intent !== "conversation") throw new Error(`AI Gateway realtime does not support the '${options.intent}' session intent on the normalized realtime route.`);
    }
    parseServerEvent(raw) {
        return raw;
    }
    serializeClientEvent(event, options) {
        this.assertConversationIntent(options);
        return event;
    }
    buildSessionConfig(config, options) {
        this.assertConversationIntent(options);
        return config;
    }
};
/**
* Build the Gateway realtime WebSocket URL. The HTTP(S) base URL is upgraded to
* WS(S) and the model id rides the `?ai-model-id=` query — the WS transport of
* the `ai-model-id` header the HTTP routes use, since a browser `WebSocket`
* cannot set headers. The model id is passed through verbatim; the Gateway owns
* resolution (including the bare → `openai/` qualification), exactly like the
* non-realtime routes. The query is slash-safe for qualified ids such as
* `openai/gpt-realtime-2`.
*/ function toGatewayRealtimeUrl(baseURL, modelId) {
    const url = new URL(`${baseURL.replace(/^http/, "ws")}/realtime-model`);
    url.searchParams.set("ai-model-id", modelId);
    return url.toString();
}
//#endregion
//#region src/gateway-realtime-model-settings.ts
/**
* Realtime model IDs that use the continuous Live API by default. Other IDs use
* the realtime API unless `{ api: 'live' }` is passed.
*/ const gatewayLiveModelIds = [
    "openai/gpt-live-1",
    "openai/gpt-live-1.1"
];
//#endregion
//#region src/tool/browserbase-fetch.ts
const jsonObjectSchema = ()=>z.record(z.string(), z.unknown());
const browserbaseFetchInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        url: z.describe(z.url(), "URL of the page to fetch."),
        allow_redirects: z.describe(z.optional(z.boolean()), "Whether to follow HTTP redirects (default: false)."),
        allow_insecure_ssl: z.describe(z.optional(z.boolean()), "Whether to bypass TLS certificate verification (default: false). Only use for trusted hosts."),
        proxies: z.describe(z.optional(z.boolean()), "Whether to route the request through Browserbase proxies (default: false)."),
        format: z.describe(z.optional(z.enum([
            "raw",
            "json",
            "markdown"
        ])), "Output format. raw returns the response body unchanged, markdown returns page content as Markdown, and json returns structured content using schema."),
        schema: z.describe(z.optional(jsonObjectSchema()), "JSON Schema for structured extraction. Only use with format set to json.")
    })));
const browserbaseFetchOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.object({
            id: z.string(),
            content: z.union([
                z.string(),
                jsonObjectSchema()
            ]),
            contentType: z.string(),
            encoding: z.string(),
            headers: z.record(z.string(), z.string()),
            statusCode: z.number()
        }),
        z.object({
            error: z.enum([
                "api_error",
                "configuration_error",
                "execution_error",
                "invalid_input",
                "rate_limit",
                "timeout",
                "unknown"
            ]),
            statusCode: z.optional(z.number()),
            message: z.string()
        })
    ])));
const browserbaseFetchToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.browserbase_fetch",
    inputSchema: browserbaseFetchInputSchema,
    outputSchema: browserbaseFetchOutputSchema
});
const browserbaseFetch = (config = {})=>browserbaseFetchToolFactory(config);
//#endregion
//#region src/tool/browserbase-search.ts
const browserbaseSearchInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        query: z.describe(z.string().check(z.minLength(1)).check(z.maxLength(200)), "Web search query. Must be between 1 and 200 characters."),
        num_results: z.describe(z.optional(z.number().check(z.int()).check(z.minimum(1)).check(z.maximum(25))), "Maximum number of results to return (1-25, default: 10).")
    })));
const browserbaseSearchOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.object({
            query: z.string(),
            requestId: z.string(),
            results: z.array(z.object({
                id: z.string(),
                title: z.string(),
                url: z.string(),
                author: z.optional(z.string()),
                favicon: z.optional(z.string()),
                image: z.optional(z.string()),
                publishedDate: z.optional(z.string())
            }))
        }),
        z.object({
            error: z.enum([
                "api_error",
                "configuration_error",
                "execution_error",
                "invalid_input",
                "rate_limit",
                "timeout",
                "unknown"
            ]),
            statusCode: z.optional(z.number()),
            message: z.string()
        })
    ])));
const browserbaseSearchToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.browserbase_search",
    inputSchema: browserbaseSearchInputSchema,
    outputSchema: browserbaseSearchOutputSchema
});
const browserbaseSearch = (config = {})=>browserbaseSearchToolFactory(config);
//#endregion
//#region src/tool/gateway-tool-error.ts
const gatewayToolErrorSchema = ()=>z.catchall(z.object({
        error: z.enum([
            "api_error",
            "configuration_error",
            "execution_error",
            "gateway_rate_limit",
            "invalid_input",
            "rate_limit",
            "timeout",
            "unknown",
            "unknown_tool"
        ]),
        message: z.string(),
        statusCode: z.optional(z.number()),
        retryAfter: z.optional(z.string()),
        statusText: z.optional(z.string())
    }), z.unknown());
//#endregion
//#region src/tool/deepseek-fetch.ts
const deepseekFetchInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        url: z.describe(z.string(), "URL to fetch, at most 8192 characters; HTTP(S) only, without a username or password.")
    })));
const deepseekFetchOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.catchall(z.object({
            title: z.nullish(z.string()),
            content: z.string()
        }), z.unknown()),
        gatewayToolErrorSchema()
    ])));
const deepseekFetchToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.deepseek_fetch",
    inputSchema: deepseekFetchInputSchema,
    outputSchema: deepseekFetchOutputSchema
});
const deepseekFetch = (config = {})=>deepseekFetchToolFactory(config);
//#endregion
//#region src/tool/deepseek-search.ts
const deepseekSearchInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        query: z.describe(z.string(), "Web search query, 1 to 128 Unicode characters. Supports site:, -site:, lang:, after:, before:, and quoted phrases."),
        count: z.describe(z.optional(z.number().check(z.int())), "Number of results, 1 to 50 (default: 10)."),
        need_content: z.describe(z.optional(z.boolean()), "Include available page content (default: false)."),
        ori_question: z.describe(z.optional(z.nullable(z.string())), "Original user question, 1 to 128 Unicode characters.")
    })));
const deepseekSearchOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.catchall(z.object({
            results: z.array(z.catchall(z.object({
                authority: z.nullish(z.number()),
                content: z.nullish(z.string()),
                date: z.nullish(z.string()),
                rerank_score: z.nullish(z.number()),
                site_icon: z.nullish(z.string()),
                site_name: z.nullish(z.string()),
                snippet: z.nullish(z.string()),
                summary: z.nullish(z.string()),
                title: z.nullish(z.string()),
                url: z.nullish(z.string())
            }), z.unknown()))
        }), z.unknown()),
        gatewayToolErrorSchema()
    ])));
const deepseekSearchToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.deepseek_search",
    inputSchema: deepseekSearchInputSchema,
    outputSchema: deepseekSearchOutputSchema
});
const deepseekSearch = (config = {})=>deepseekSearchToolFactory(config);
//#endregion
//#region src/tool/exa-search.ts
const exaSearchInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        query: z.describe(z.string(), "Natural-language web search query. This is required."),
        type: z.describe(z.optional(z.enum([
            "auto",
            "fast",
            "instant"
        ])), "Search method. Use auto for the default balance of speed and quality."),
        num_results: z.describe(z.optional(z.number()), "Maximum number of results to return (1-100, default: 10)."),
        category: z.describe(z.optional(z.enum([
            "company",
            "people",
            "research paper",
            "news",
            "personal site",
            "financial report"
        ])), "Optional content category to focus results."),
        user_location: z.describe(z.optional(z.string()), "Two-letter ISO country code such as 'US'."),
        include_domains: z.describe(z.optional(z.array(z.string())), "Only return results from these domains."),
        exclude_domains: z.describe(z.optional(z.array(z.string())), "Exclude results from these domains."),
        start_published_date: z.describe(z.optional(z.string()), "Only return links published after this ISO 8601 date."),
        end_published_date: z.describe(z.optional(z.string()), "Only return links published before this ISO 8601 date."),
        contents: z.describe(z.optional(z.object({
            text: z.optional(z.union([
                z.boolean(),
                z.object({
                    max_characters: z.optional(z.number()),
                    include_html_tags: z.optional(z.boolean()),
                    verbosity: z.optional(z.enum([
                        "compact",
                        "standard",
                        "full"
                    ])),
                    include_sections: z.optional(z.array(z.enum([
                        "header",
                        "navigation",
                        "banner",
                        "body",
                        "sidebar",
                        "footer",
                        "metadata"
                    ]))),
                    exclude_sections: z.optional(z.array(z.enum([
                        "header",
                        "navigation",
                        "banner",
                        "body",
                        "sidebar",
                        "footer",
                        "metadata"
                    ])))
                })
            ])),
            highlights: z.optional(z.union([
                z.boolean(),
                z.object({
                    query: z.optional(z.string()),
                    max_characters: z.optional(z.number())
                })
            ])),
            max_age_hours: z.optional(z.number()),
            livecrawl_timeout: z.optional(z.number()),
            subpages: z.optional(z.number()),
            subpage_target: z.optional(z.union([
                z.string(),
                z.array(z.string())
            ])),
            extras: z.optional(z.object({
                links: z.optional(z.number()),
                image_links: z.optional(z.number())
            }))
        })), "Controls extracted page content and freshness.")
    })));
const exaSearchOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.object({
            requestId: z.string(),
            searchType: z.optional(z.string()),
            resolvedSearchType: z.optional(z.string()),
            results: z.array(z.object({
                title: z.string(),
                url: z.string(),
                id: z.string(),
                publishedDate: z.optional(z.nullable(z.string())),
                author: z.optional(z.nullable(z.string())),
                image: z.optional(z.nullable(z.string())),
                favicon: z.optional(z.nullable(z.string())),
                text: z.optional(z.string()),
                highlights: z.optional(z.array(z.string())),
                highlightScores: z.optional(z.array(z.number())),
                summary: z.optional(z.string()),
                subpages: z.optional(z.array(z.any())),
                extras: z.optional(z.object({
                    links: z.optional(z.array(z.string())),
                    imageLinks: z.optional(z.array(z.string()))
                }))
            })),
            costDollars: z.optional(z.object({
                total: z.optional(z.number()),
                search: z.optional(z.record(z.string(), z.number()))
            }))
        }),
        z.object({
            error: z.enum([
                "api_error",
                "rate_limit",
                "timeout",
                "invalid_input",
                "configuration_error",
                "execution_error",
                "unknown"
            ]),
            statusCode: z.optional(z.number()),
            message: z.string()
        })
    ])));
const exaSearchToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.exa_search",
    inputSchema: exaSearchInputSchema,
    outputSchema: exaSearchOutputSchema
});
const exaSearch = (config = {})=>exaSearchToolFactory(config);
//#endregion
//#region src/tool/parallel-search.ts
const parallelSearchModes = [
    "turbo",
    "fast",
    "basic",
    "advanced",
    "one-shot",
    "agentic"
];
const parallelSearchInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        objective: z.describe(z.string(), "Natural-language description of the web research goal, including source or freshness guidance and broader context from the task. Maximum 5000 characters."),
        search_queries: z.describe(z.optional(z.array(z.string())), "Provide 2-3 concise keyword queries, 3-6 words each (max 5, 200 chars each). Strongly recommended; the search runs on these queries."),
        mode: z.describe(z.optional(z.enum(parallelSearchModes)), "Search mode: \"turbo\" and \"fast\" return quickly with shorter excerpts, \"basic\" is balanced (default), \"advanced\" is the most thorough. \"turbo\" supports English and Japanese only. \"one-shot\" and \"agentic\" are deprecated aliases of \"basic\" and \"advanced\"."),
        max_results: z.describe(z.optional(z.number()), "Maximum number of results to return (1-20). Defaults to 10 if not specified."),
        source_policy: z.describe(z.optional(z.object({
            include_domains: z.describe(z.optional(z.array(z.string())), "Domains or domain/path prefixes to restrict results to, without scheme or port. Example: ['wikipedia.org', 'docs.python.org/3']."),
            exclude_domains: z.describe(z.optional(z.array(z.string())), "Domains or domain/path prefixes to exclude, without scheme or port. Example: ['reddit.com']."),
            after_date: z.describe(z.optional(z.string()), "Only include results published on or after this date. Use an ISO 8601 calendar date formatted YYYY-MM-DD (e.g. 2025-01-01); do not include a time.")
        })), "Source policy for controlling which domains to include/exclude and freshness."),
        excerpts: z.describe(z.optional(z.object({
            max_chars_per_result: z.describe(z.optional(z.number()), "Maximum characters per result."),
            max_chars_total: z.describe(z.optional(z.number()), "Deprecated: use the top-level max_chars_total.")
        })), "Excerpt configuration for controlling result length."),
        max_chars_total: z.describe(z.optional(z.number()), "Maximum total characters across all result excerpts."),
        fetch_policy: z.describe(z.optional(z.object({
            max_age_seconds: z.describe(z.optional(z.number()), "Maximum age of cached content in seconds before a live fetch, minimum 600."),
            timeout_seconds: z.describe(z.optional(z.number()), "Timeout in seconds for a live fetch when content is not cached. Capped by the gateway tool timeout."),
            disable_cache_fallback: z.describe(z.optional(z.boolean()), "Return an error instead of older cached content when a live fetch fails.")
        })), "Fetch policy for controlling content freshness."),
        location: z.describe(z.optional(z.string()), "ISO 3166-1 alpha-2 country code to localize results, e.g. \"us\".")
    })));
const parallelSearchOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.object({
            search_id: z.string(),
            results: z.array(z.object({
                url: z.string(),
                title: z.optional(z.nullable(z.string())),
                publish_date: z.optional(z.nullable(z.string())),
                excerpts: z.array(z.string())
            })),
            warnings: z.optional(z.nullable(z.array(z.object({
                type: z.string(),
                message: z.string(),
                detail: z.optional(z.nullable(z.record(z.string(), z.unknown())))
            })))),
            usage: z.optional(z.nullable(z.array(z.object({
                name: z.string(),
                count: z.optional(z.number())
            })))),
            session_id: z.optional(z.string())
        }),
        gatewayToolErrorSchema()
    ])));
const parallelSearchToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.parallel_search",
    inputSchema: parallelSearchInputSchema,
    outputSchema: parallelSearchOutputSchema
});
const parallelSearch = (config = {})=>parallelSearchToolFactory(config);
//#endregion
//#region src/tool/perplexity-search.ts
const perplexitySearchInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        query: z.describe(z.union([
            z.string(),
            z.array(z.string())
        ]), "Search query (string) or multiple queries (array of up to 5 strings). Multi-query searches return combined results from all queries."),
        max_results: z.describe(z.optional(z.number()), "Maximum number of search results to return (1-20, default: 10)"),
        max_tokens_per_page: z.describe(z.optional(z.number()), "Maximum number of tokens to extract per search result page (256-2048, default: 2048)"),
        max_tokens: z.describe(z.optional(z.number()), "Maximum total tokens across all search results (default: 25000, max: 1000000)"),
        country: z.describe(z.optional(z.string()), "Two-letter ISO 3166-1 alpha-2 country code for regional search results (e.g., 'US', 'GB', 'FR')"),
        search_domain_filter: z.describe(z.optional(z.array(z.string())), "List of domains to include or exclude from search results (max 20). To include: ['nature.com', 'science.org']. To exclude: ['-example.com', '-spam.net']"),
        search_language_filter: z.describe(z.optional(z.array(z.string())), "List of ISO 639-1 language codes to filter results (max 10, lowercase). Examples: ['en', 'fr', 'de']"),
        search_after_date: z.describe(z.optional(z.string()), "Include only results published after this date. Format: 'MM/DD/YYYY' (e.g., '3/1/2025'). Cannot be used with search_recency_filter."),
        search_before_date: z.describe(z.optional(z.string()), "Include only results published before this date. Format: 'MM/DD/YYYY' (e.g., '3/15/2025'). Cannot be used with search_recency_filter."),
        last_updated_after_filter: z.describe(z.optional(z.string()), "Include only results last updated after this date. Format: 'MM/DD/YYYY' (e.g., '3/1/2025'). Cannot be used with search_recency_filter."),
        last_updated_before_filter: z.describe(z.optional(z.string()), "Include only results last updated before this date. Format: 'MM/DD/YYYY' (e.g., '3/15/2025'). Cannot be used with search_recency_filter."),
        search_recency_filter: z.describe(z.optional(z.enum([
            "day",
            "week",
            "month",
            "year"
        ])), "Filter results by relative time period. Cannot be used with search_after_date or search_before_date.")
    })));
const perplexitySearchOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.object({
            results: z.array(z.object({
                title: z.string(),
                url: z.string(),
                snippet: z.string(),
                date: z.optional(z.string()),
                lastUpdated: z.optional(z.string())
            })),
            id: z.string()
        }),
        z.object({
            error: z.enum([
                "api_error",
                "rate_limit",
                "timeout",
                "invalid_input",
                "unknown"
            ]),
            statusCode: z.optional(z.number()),
            message: z.string()
        })
    ])));
const perplexitySearchToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.perplexity_search",
    inputSchema: perplexitySearchInputSchema,
    outputSchema: perplexitySearchOutputSchema
});
const perplexitySearch = (config = {})=>perplexitySearchToolFactory(config);
//#endregion
//#region src/tool/tako-search.ts
const takoDataSourceInputSchema = ()=>z.object({
        count: z.describe(z.optional(z.number()), "Maximum number of data results to return (1-20). When include_contents is true, each additional result adds its own data surcharge."),
        include_contents: z.describe(z.optional(z.boolean()), "Inline rows for each data result. This adds a data surcharge based on row count and dataset source. To estimate cost, search with include_contents disabled and inspect cards.content.export_pricing. This applies to every returned card; limit sources.data.count and sources.data.max_rows to control cost."),
        mode: z.describe(z.optional(z.enum([
            "inline",
            "url"
        ])), "Requested data delivery mode. Search card data is always inline."),
        content_format: z.describe(z.optional(z.enum([
            "card_json",
            "csv",
            "json_compact",
            "json_records"
        ])), "Serialization for inlined card data."),
        max_rows: z.describe(z.optional(z.number()), "Maximum rows to inline per result. Omit to use the allowance in cards.content.export_pricing. A data surcharge applies per 1,000 exported rows; lower values reduce cost."),
        node_ids: z.describe(z.optional(z.array(z.string())), "Data Graph node IDs to prioritize. Maximum 20."),
        strict: z.describe(z.optional(z.boolean()), "Only return cards matching node_ids. Requires a non-empty node_ids.")
    });
const takoWebSourceInputSchema = ()=>z.object({
        count: z.describe(z.optional(z.number()), "Maximum number of web results to return (1-20)."),
        include_contents: z.describe(z.optional(z.boolean()), "Inline extracted web page text. This can add a data charge."),
        category: z.describe(z.optional(z.enum([
            "finance",
            "news",
            "sports"
        ])), "Optional web-result category filter."),
        include_domains: z.describe(z.optional(z.array(z.string())), "Only return results from these bare domains."),
        exclude_domains: z.describe(z.optional(z.array(z.string())), "Exclude results from these bare domains."),
        snippet_max_chars: z.describe(z.optional(z.number()), "Maximum characters in each web-result snippet."),
        highlights: z.describe(z.optional(z.boolean()), "Include highlighted passages in web results. Defaults to true in AI Gateway."),
        article_content_max_chars: z.describe(z.optional(z.number()), "Maximum extracted characters per web page when including contents."),
        published_after: z.describe(z.optional(z.string()), "Keep results published on or after this ISO date (YYYY-MM-DD)."),
        published_before: z.describe(z.optional(z.string()), "Keep results published on or before this ISO date (YYYY-MM-DD).")
    });
const takoSearchInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        query: z.describe(z.string(), "Natural-language search query. Include the entity, metric, and time period. Quote a phrase to force it to one entity, for example \"Tesla\":PRODUCT price."),
        effort: z.describe(z.optional(z.enum([
            "deep",
            "fast",
            "instant"
        ])), "Search effort. fast is the balanced default, instant favors cached results and low latency, and deep broadens retrieval with reranking at higher cost and latency."),
        sources: z.describe(z.optional(z.object({
            data: z.optional(takoDataSourceInputSchema()),
            web: z.optional(takoWebSourceInputSchema())
        })), "Sources to search. Omit to search both curated data and the web. When provided, only keys present are searched."),
        location: z.describe(z.optional(z.object({
            latitude: z.describe(z.number(), "Latitude between -90 and 90."),
            longitude: z.describe(z.number(), "Longitude between -180 and 180.")
        })), "End-user coordinates for localized results."),
        country_code: z.describe(z.optional(z.string()), "Two-letter ISO 3166-1 country code, such as 'US'."),
        locale: z.describe(z.optional(z.string()), "BCP-47 locale, such as 'en-US'."),
        timezone: z.describe(z.optional(z.string()), "IANA timezone, such as 'America/New_York'."),
        output_settings: z.describe(z.optional(z.object({
            image_dark_mode: z.describe(z.optional(z.boolean()), "Render card preview images in dark mode."),
            force_refresh: z.describe(z.optional(z.boolean()), "Instant-effort only. Request a refreshed instant result.")
        })), "Controls card rendering in the search response."),
        include_related: z.describe(z.optional(z.number()), "Maximum related search suggestions to include (1-20).")
    })));
const takoDatasetCellSchema = ()=>z.nullable(z.union([
        z.boolean(),
        z.number(),
        z.string()
    ]));
const takoResultContentSchema = ()=>z.catchall(z.object({
        content_format: z.nullish(z.enum([
            "card_json",
            "csv",
            "json_compact",
            "json_records"
        ])),
        cost: z.optional(z.number()),
        data: z.nullish(z.string()),
        records: z.nullish(z.array(z.record(z.string(), takoDatasetCellSchema()))),
        dataset: z.nullish(z.object({
            columns: z.array(z.object({
                name: z.string(),
                type: z.enum([
                    "boolean",
                    "date",
                    "datetime",
                    "number",
                    "string"
                ]),
                unit: z.nullish(z.string())
            })),
            rows: z.array(z.array(takoDatasetCellSchema())),
            total_rows: z.number(),
            truncated: z.boolean(),
            ref: z.string(),
            sources: z.array(z.object({
                name: z.string(),
                index: z.optional(z.enum([
                    "data",
                    "web"
                ]))
            })),
            provenance: z.optional(z.enum([
                "query",
                "web_extraction"
            ]))
        })),
        card_data: z.nullish(z.catchall(z.object({}), z.unknown())),
        card_data_schema: z.nullish(z.catchall(z.object({}), z.unknown())),
        url: z.nullish(z.string()),
        expires_at: z.nullish(z.string()),
        total_rows: z.nullish(z.number()),
        truncated: z.optional(z.boolean()),
        premium_rows: z.nullish(z.record(z.string(), z.number())),
        redacted_cells: z.nullish(z.record(z.string(), z.array(z.number()))),
        total_matching: z.nullish(z.number()),
        export_pricing: z.nullish(z.catchall(z.object({
            baseline_usd: z.number(),
            free_rows: z.optional(z.number()),
            max_rows_ceiling: z.number(),
            row_cpm_usd: z.number(),
            premium_row_cpm_usd: z.nullish(z.record(z.string(), z.number())),
            variable_cost_max_usd: z.nullish(z.number())
        }), z.unknown())),
        manifest: z.nullish(z.array(z.object({
            dtype: z.nullish(z.enum([
                "boolean",
                "date",
                "datetime",
                "number",
                "string"
            ])),
            entity: z.nullish(z.string()),
            metric: z.nullish(z.string()),
            name: z.nullish(z.string()),
            unit: z.nullish(z.string())
        })))
    }), z.unknown());
const takoCardSchema = ()=>z.catchall(z.object({
        card_id: z.nullish(z.string()),
        title: z.nullish(z.string()),
        description: z.nullish(z.string()),
        semantic_description: z.nullish(z.string()),
        webpage_url: z.nullish(z.string()),
        image_url: z.nullish(z.string()),
        embed_url: z.nullish(z.string()),
        sources: z.nullish(z.array(z.object({
            source_name: z.nullish(z.string()),
            source_description: z.nullish(z.string()),
            source_index: z.enum([
                "data",
                "web"
            ]),
            source_text: z.nullish(z.string()),
            url: z.nullish(z.string())
        }))),
        methodologies: z.nullish(z.array(z.object({
            methodology_name: z.nullable(z.string()),
            methodology_description: z.nullable(z.string())
        }))),
        source_indexes: z.nullish(z.array(z.enum([
            "data",
            "web"
        ]))),
        card_type: z.nullish(z.string()),
        relevance: z.nullish(z.enum([
            "High",
            "Low",
            "Medium"
        ])),
        relevance_score: z.nullish(z.number()),
        content: z.nullish(takoResultContentSchema()),
        exportable: z.optional(z.boolean()),
        nodes: z.nullish(z.array(z.object({
            id: z.string(),
            type: z.enum([
                "entity",
                "metric"
            ]),
            name: z.string(),
            description: z.nullish(z.string())
        }))),
        metric_definitions: z.nullish(z.array(z.object({
            name: z.string(),
            definition: z.string()
        }))),
        data_freshness: z.nullish(z.object({
            coverage_end: z.nullish(z.string()),
            data_as_of: z.nullish(z.string()),
            last_updated: z.nullish(z.string())
        })),
        placeholder: z.nullish(z.catchall(z.object({
            withheld_source: z.string(),
            reason: z.nullish(z.enum([
                "not_served",
                "over_cap"
            ]))
        }), z.unknown()))
    }), z.unknown());
const takoWebResultSchema = ()=>z.catchall(z.object({
        title: z.string(),
        url: z.string(),
        snippet: z.nullish(z.string()),
        source_name: z.nullish(z.string()),
        publish_date: z.nullish(z.string()),
        content: z.nullish(takoResultContentSchema())
    }), z.unknown());
const takoSearchOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.catchall(z.object({
            request_id: z.string(),
            cards: z.optional(z.array(takoCardSchema())),
            web_results: z.optional(z.array(takoWebResultSchema())),
            usage: z.nullish(z.catchall(z.object({
                total_cost_usd: z.number(),
                compute: z.nullish(z.catchall(z.object({
                    cost_usd: z.number()
                }), z.unknown())),
                data: z.nullish(z.catchall(z.object({
                    cost_usd: z.number(),
                    datasets: z.number(),
                    data_points: z.nullish(z.number())
                }), z.unknown())),
                variable_cost: z.nullish(z.catchall(z.object({
                    cost_usd: z.number()
                }), z.unknown()))
            }), z.unknown())),
            related: z.nullish(z.array(z.catchall(z.object({}), z.unknown())))
        }), z.unknown()),
        gatewayToolErrorSchema()
    ])));
const takoSearchToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.tako_search",
    inputSchema: takoSearchInputSchema,
    outputSchema: takoSearchOutputSchema
});
const takoSearch = (config = {})=>takoSearchToolFactory(config);
//#endregion
//#region src/tool/tako-contents.ts
const takoContentsInputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        url: z.describe(z.string(), "The result to fetch: a Tako card's webpage_url or a web result's url, usually from Tako Search. A card URL returns the card's data, and any other URL returns the page's extracted text."),
        mode: z.describe(z.optional(z.enum([
            "inline",
            "url"
        ])), "Delivery mode. inline, the default, returns the content in the result. url returns a signed download link that expires after a few minutes; use it only when the application saves the content to a file. A url export without max_rows exports and bills the whole card, up to 100,000 rows."),
        content_format: z.describe(z.optional(z.enum([
            "card_json",
            "csv",
            "json_compact",
            "json_records"
        ])), "Serialization for Tako card data. card_json returns the card's own structure, and not every card type supports it. Web pages always return text."),
        max_rows: z.describe(z.optional(z.number()), "Maximum card rows to return and bill. A data surcharge applies per 1,000 exported rows; lower values reduce cost. In inline mode it defaults to and is capped at 2,000. A card with a date column keeps its newest rows. Web pages ignore it."),
        offset: z.describe(z.optional(z.number()), "Card rows to skip before the export starts (0-100,000). Use it with max_rows to page through a long list, and stop when a call returns fewer rows than max_rows. Cards with a date column, sports cards, and card_json reject an offset above 0. Web pages ignore it."),
        max_chars: z.describe(z.optional(z.number()), "Maximum characters of a web page's full extracted text (1-1,000,000). Omit it to return the whole page. It doesn't apply to highlights, which use highlights.max_characters. Tako cards ignore it."),
        highlights: z.describe(z.optional(z.object({
            query: z.describe(z.optional(z.string()), "The question the passages should answer. Omit it to get the page's leading passages."),
            max_characters: z.describe(z.optional(z.number()), "Total characters across the returned passages (100-20,000). Defaults to 4,000.")
        })), "Return only the passages of a web page that answer query, instead of its full text. Tako cards reject it."),
        quote_only: z.describe(z.optional(z.boolean()), "Return only the export's price (cost and export_pricing), without fetching content or charging for it. The quote is the most the export can cost, including any variable cost. Use it before a large export, or before exporting a card that can carry variable cost.")
    })));
const columnTypeSchema = ()=>z.string();
const cellSchema = ()=>z.nullable(z.union([
        z.boolean(),
        z.number(),
        z.string(),
        z.array(z.record(z.string(), z.unknown()))
    ]));
const takoContentItemSchema = ()=>z.extend(takoResultContentSchema(), {
        records: z.nullish(z.array(z.record(z.string(), cellSchema()))),
        dataset: z.nullish(z.catchall(z.object({
            columns: z.array(z.object({
                name: z.string(),
                type: columnTypeSchema(),
                unit: z.nullish(z.string())
            })),
            rows: z.array(z.array(cellSchema())),
            total_rows: z.number(),
            truncated: z.boolean(),
            ref: z.string(),
            sources: z.array(z.object({
                name: z.string(),
                index: z.optional(z.string())
            })),
            provenance: z.optional(z.string())
        }), z.unknown())),
        manifest: z.nullish(z.array(z.catchall(z.object({
            dtype: z.nullish(columnTypeSchema()),
            entity: z.nullish(z.string()),
            metric: z.nullish(z.string()),
            name: z.nullish(z.string()),
            unit: z.nullish(z.string()),
            premium_class: z.nullish(z.string())
        }), z.unknown()))),
        source_url: z.string(),
        delivery: z.optional(z.string()),
        description: z.nullish(z.string()),
        offset: z.nullish(z.number()),
        premium: z.optional(z.boolean())
    });
const takoContentsOutputSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.union([
        z.catchall(z.object({
            request_id: z.string(),
            contents: z.optional(z.array(takoContentItemSchema())),
            usage: z.nullish(z.catchall(z.object({
                total_cost_usd: z.number(),
                compute: z.nullish(z.catchall(z.object({
                    cost_usd: z.number()
                }), z.unknown())),
                data: z.nullish(z.catchall(z.object({
                    cost_usd: z.number(),
                    datasets: z.number(),
                    data_points: z.nullish(z.number())
                }), z.unknown())),
                variable_cost: z.nullish(z.catchall(z.object({
                    cost_usd: z.number()
                }), z.unknown()))
            }), z.unknown()))
        }), z.unknown()),
        gatewayToolErrorSchema()
    ])));
const takoContentsToolFactory = (0, __TURBOPACK__imported__module__122199__["pG"])({
    id: "gateway.tako_contents",
    inputSchema: takoContentsInputSchema,
    outputSchema: takoContentsOutputSchema
});
const takoContents = (config = {})=>takoContentsToolFactory(config);
//#endregion
//#region src/gateway-tools.ts
/**
* Gateway-specific provider-defined tools.
*/ const gatewayTools = {
    /**
	* Fetch page content using Browserbase's lightweight Fetch API.
	*
	* Supports raw, Markdown, and schema-driven JSON output as well as redirects,
	* proxy routing, and TLS controls.
	*/ browserbaseFetch,
    /**
	* Search the web using Browserbase's Search API for fast, structured results.
	*
	* Returns titles, URLs, and available publication metadata without requiring
	* a browser session.
	*/ browserbaseSearch,
    /**
	* Fetch a page as Markdown through DeepSeek's standalone Fetch API.
	* Executed by AI Gateway for any model, separate from native model web search.
	*/ deepseekFetch,
    /**
	* Search the web through DeepSeek's standalone Search API.
	* Executed by AI Gateway for any model, separate from native model web search.
	*/ deepseekSearch,
    /**
	* Search the web using Exa for current information and token-efficient
	* excerpts optimized for agent workflows.
	*
	* Supports search type, category, domain, date, location, and content
	* extraction controls.
	*/ exaSearch,
    /**
	* Search the web using Parallel AI's Search API for LLM-optimized excerpts.
	*
	* Takes a natural language objective and returns relevant excerpts,
	* replacing multiple keyword searches with a single call for broad
	* or complex queries. Supports different search types for depth vs
	* breadth tradeoffs.
	*/ parallelSearch,
    /**
	* Search the web using Perplexity's Search API for real-time information,
	* news, research papers, and articles.
	*
	* Provides ranked search results with advanced filtering options including
	* domain, language, date range, and recency filters.
	*/ perplexitySearch,
    /**
	* Fetch the data behind one Tako result: a Tako card's rows, or a web page's
	* extracted text. Pairs with `takoSearch`.
	*
	* Supports inline delivery or a short-lived download link, card data
	* formats, row paging, query-focused web passages, free price quotes, and a
	* limit on each export's quoted price. A card export is billed per row at the card's
	* `content.export_pricing`; see Tako's pricing page:
	* https://docs.tako.com/documentation/integrating-tako/contents/pricing
	*/ takoContents,
    /**
	* Search the web and Tako's curated knowledge graph in one call for
	* token-efficient web excerpts and structured data results grounded in
	* premium sources, each with an embed-ready visualization.
	*
	* Supports effort, per-source web and data controls, localization, and inline
	* contents for agents that need to reason over underlying data.
	*/ takoSearch
};
//#endregion
//#region src/vercel-environment.ts
async function getVercelRequestId() {
    return (0, __TURBOPACK__imported__module__725150__["getContext"])().headers?.["x-vercel-id"];
}
//#endregion
//#region src/version.ts
const VERSION = "4.0.165";
//#endregion
//#region src/gateway-provider.ts
const AI_GATEWAY_PROTOCOL_VERSION = "0.0.1";
/** Response shape of `POST /v1/realtime/client-secrets`. `expiresAt` is epoch seconds. */ const gatewayClientSecretResponseSchema = (0, __TURBOPACK__imported__module__122199__["Dq"])(()=>(0, __TURBOPACK__imported__module__122199__["uO"])(z.object({
        token: z.string(),
        expiresAt: z.nullish(z.number())
    })));
/**
* Create a remote provider instance.
*/ function createGateway(options = {}) {
    let pendingMetadata = null;
    let metadataCache = null;
    const cacheRefreshMillis = options.metadataCacheRefreshMillis ?? 3e5;
    let lastFetchTime = 0;
    const baseURL = (0, __TURBOPACK__imported__module__122199__["Kh"])(options.baseURL) ?? "https://ai-gateway.vercel.sh/v4/ai";
    const createAuthHeaders = (auth)=>(0, __TURBOPACK__imported__module__122199__["VJ"])({
            Authorization: `Bearer ${auth.token}`,
            "ai-gateway-protocol-version": AI_GATEWAY_PROTOCOL_VERSION,
            [GATEWAY_AUTH_METHOD_HEADER]: auth.authMethod,
            ...options.teamIdOrSlug != null ? {
                [VERCEL_AI_GATEWAY_TEAM_HEADER]: options.teamIdOrSlug
            } : {},
            ...options.headers
        }, `ai-sdk-gateway/${VERSION}`);
    const getHeaders = async (onResolved)=>{
        try {
            const headers = createAuthHeaders(await getGatewayAuthToken(options));
            onResolved?.(headers);
            return headers;
        } catch (error) {
            throw GatewayAuthenticationError.createContextualError({
                apiKeyProvided: false,
                oidcTokenProvided: false,
                statusCode: 401,
                cause: error
            });
        }
    };
    const getRealtimeAuthToken = async ()=>{
        try {
            return await getGatewayAuthToken(options);
        } catch (error) {
            throw GatewayAuthenticationError.createContextualError({
                apiKeyProvided: false,
                oidcTokenProvided: false,
                statusCode: 401,
                cause: error
            });
        }
    };
    const mintClientSecret = async (params)=>{
        assertGatewayClientSecretServerEnvironment();
        const auth = await getRealtimeAuthToken();
        const headers = createAuthHeaders(auth);
        const url = new URL("/v1/realtime/client-secrets", baseURL).toString();
        try {
            const { value } = await (0, __TURBOPACK__imported__module__122199__["YH"])({
                url,
                headers,
                body: {
                    model: params.modelId,
                    ...params.routeKind != null && {
                        routeKind: params.routeKind
                    },
                    ...params.expiresAfterSeconds != null && {
                        expiresIn: params.expiresAfterSeconds
                    }
                },
                successfulResponseHandler: (0, __TURBOPACK__imported__module__122199__["kc"])(gatewayClientSecretResponseSchema),
                failedResponseHandler: (0, __TURBOPACK__imported__module__122199__["Rn"])({
                    errorSchema: z.any(),
                    errorToMessage: (data)=>(0, __TURBOPACK__imported__module__721833__["Z"])(data) ?? "unknown error"
                }),
                fetch: options.fetch
            });
            return {
                token: value.token,
                ...value.expiresAt != null && {
                    expiresAt: value.expiresAt
                }
            };
        } catch (error) {
            throw await asGatewayError(error, await parseAuthMethod(headers));
        }
    };
    const createO11yHeaders = ()=>{
        const deploymentId = (0, __TURBOPACK__imported__module__122199__["ME"])({
            settingValue: void 0,
            environmentVariableName: "VERCEL_DEPLOYMENT_ID"
        });
        const environment = (0, __TURBOPACK__imported__module__122199__["ME"])({
            settingValue: void 0,
            environmentVariableName: "VERCEL_ENV"
        });
        const region = (0, __TURBOPACK__imported__module__122199__["ME"])({
            settingValue: void 0,
            environmentVariableName: "VERCEL_REGION"
        });
        const projectId = (0, __TURBOPACK__imported__module__122199__["ME"])({
            settingValue: void 0,
            environmentVariableName: "VERCEL_PROJECT_ID"
        });
        return async ()=>{
            const requestId = await getVercelRequestId();
            return {
                ...deploymentId && {
                    "ai-o11y-deployment-id": deploymentId
                },
                ...environment && {
                    "ai-o11y-environment": environment
                },
                ...region && {
                    "ai-o11y-region": region
                },
                ...requestId && {
                    "ai-o11y-request-id": requestId
                },
                ...projectId && {
                    "ai-o11y-project-id": projectId
                }
            };
        };
    };
    const createLanguageModel = (modelId)=>{
        return new GatewayLanguageModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders()
        });
    };
    const createBatch = ()=>new GatewayBatch({
            provider: "gateway",
            maxLineBytes: options.batchResultDownloads?.maxLineBytes,
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders()
        });
    const getAvailableModels = async ()=>{
        const now = options._internal?.currentDate?.().getTime() ?? Date.now();
        if (!pendingMetadata || now - lastFetchTime > cacheRefreshMillis) {
            lastFetchTime = now;
            let resolvedHeaders;
            pendingMetadata = new GatewayFetchMetadata({
                baseURL,
                headers: ()=>getHeaders((headers)=>{
                        resolvedHeaders = headers;
                    }),
                fetch: options.fetch
            }).getAvailableModels().then((metadata)=>{
                metadataCache = metadata;
                return metadata;
            }).catch(async (error)=>{
                throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
            });
        }
        return metadataCache ? Promise.resolve(metadataCache) : pendingMetadata;
    };
    const getCredits = async ()=>{
        let resolvedHeaders;
        return new GatewayFetchMetadata({
            baseURL,
            headers: ()=>getHeaders((headers)=>{
                    resolvedHeaders = headers;
                }),
            fetch: options.fetch
        }).getCredits().catch(async (error)=>{
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        });
    };
    const getSpendReport = async (params)=>{
        let resolvedHeaders;
        return new GatewaySpendReport({
            baseURL,
            headers: ()=>getHeaders((headers)=>{
                    resolvedHeaders = headers;
                }),
            fetch: options.fetch
        }).getSpendReport(params).catch(async (error)=>{
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        });
    };
    const getGenerationInfo = async (params)=>{
        let resolvedHeaders;
        return new GatewayGenerationInfoFetcher({
            baseURL,
            headers: ()=>getHeaders((headers)=>{
                    resolvedHeaders = headers;
                }),
            fetch: options.fetch
        }).getGenerationInfo(params).catch(async (error)=>{
            throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
        });
    };
    const provider = function(modelId) {
        if (new.target) throw new Error("The Gateway Provider model function cannot be called with the new keyword.");
        return createLanguageModel(modelId);
    };
    provider.specificationVersion = "v4";
    provider.getAvailableModels = getAvailableModels;
    provider.getCredits = getCredits;
    provider.getSpendReport = getSpendReport;
    provider.getGenerationInfo = getGenerationInfo;
    provider.imageModel = (modelId)=>{
        return new GatewayImageModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders()
        });
    };
    provider.languageModel = createLanguageModel;
    provider.experimental_batch = createBatch;
    const createEmbeddingModel = (modelId)=>{
        return new GatewayEmbeddingModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders()
        });
    };
    provider.embeddingModel = createEmbeddingModel;
    provider.textEmbeddingModel = createEmbeddingModel;
    provider.videoModel = (modelId)=>{
        return new GatewayVideoModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders()
        });
    };
    const createRerankingModel = (modelId)=>{
        return new GatewayRerankingModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders()
        });
    };
    provider.rerankingModel = createRerankingModel;
    provider.reranking = createRerankingModel;
    const createDecisionModel = (modelId)=>{
        return new GatewayDecisionModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders()
        });
    };
    provider.decisionModel = createDecisionModel;
    provider.decision = createDecisionModel;
    provider.evaluationModel = createDecisionModel;
    provider.evaluation = createDecisionModel;
    const createExtractionModel = (modelId)=>{
        return new GatewayExtractionModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders()
        });
    };
    provider.extractionModel = createExtractionModel;
    provider.extraction = createExtractionModel;
    const createSpeechModel = (modelId)=>{
        return new GatewaySpeechModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders(),
            webSocket: options.webSocket
        });
    };
    provider.speechModel = createSpeechModel;
    provider.speech = createSpeechModel;
    provider.experimental_speech = Object.assign((modelId)=>createSpeechModel(modelId), {
        getToken: async (tokenOptions)=>{
            const secret = await mintClientSecret({
                modelId: tokenOptions.model,
                routeKind: "speech",
                ...tokenOptions.expiresAfterSeconds != null && {
                    expiresAfterSeconds: tokenOptions.expiresAfterSeconds
                }
            });
            return {
                token: secret.token,
                url: toGatewaySpeechUrl(baseURL, tokenOptions.model),
                ...secret.expiresAt != null && {
                    expiresAt: secret.expiresAt
                }
            };
        }
    });
    const createTranscriptionModel = (modelId)=>{
        return new GatewayTranscriptionModel(modelId, {
            provider: "gateway",
            baseURL,
            headers: getHeaders,
            fetch: options.fetch,
            o11yHeaders: createO11yHeaders(),
            webSocket: options.webSocket
        });
    };
    provider.transcriptionModel = createTranscriptionModel;
    provider.transcription = createTranscriptionModel;
    provider.experimental_transcription = Object.assign((modelId)=>createTranscriptionModel(modelId), {
        getToken: async (tokenOptions)=>{
            const secret = await mintClientSecret({
                modelId: tokenOptions.model,
                routeKind: "transcription",
                ...tokenOptions.expiresAfterSeconds != null && {
                    expiresAfterSeconds: tokenOptions.expiresAfterSeconds
                }
            });
            return {
                token: secret.token,
                url: toGatewayTranscriptionUrl(baseURL, tokenOptions.model),
                ...secret.expiresAt != null && {
                    expiresAt: secret.expiresAt
                }
            };
        }
    });
    const createRealtimeModel = (modelId, realtimeOptions)=>resolveGatewayRealtimeApi(modelId, realtimeOptions) === "live" ? new GatewayRealtimeModelLive(modelId, {
            provider: "gateway.live",
            baseURL,
            teamIdOrSlug: options.teamIdOrSlug,
            createClientSecret: mintClientSecret,
            getHeaders
        }) : new GatewayRealtimeModel(modelId, {
            provider: "gateway.realtime",
            baseURL,
            teamIdOrSlug: options.teamIdOrSlug,
            createClientSecret: mintClientSecret,
            getHeaders
        });
    provider.experimental_realtime = Object.assign((modelId, realtimeOptions)=>createRealtimeModel(modelId, realtimeOptions), {
        getToken: async (tokenOptions)=>{
            const { model: modelId, api, ...secretOptions } = tokenOptions;
            const secret = await createRealtimeModel(modelId, {
                api
            }).doCreateClientSecret(secretOptions);
            return {
                token: secret.token,
                url: secret.url,
                ...secret.expiresAt != null && {
                    expiresAt: secret.expiresAt
                }
            };
        }
    });
    provider.chat = provider.languageModel;
    provider.embedding = provider.embeddingModel;
    provider.image = provider.imageModel;
    provider.video = provider.videoModel;
    provider.tools = gatewayTools;
    return provider;
}
const gateway = createGateway();
/**
* Resolves the credential for a Gateway request, in this order:
*
* 1. The `apiKey` setting (a string, or a callback resolved per request).
* 2. The `AI_GATEWAY_API_KEY` environment variable.
* 3. The Vercel OIDC token from `getVercelOidcToken()`. It is available
*    automatically on Vercel deployments, and locally after `vercel env pull`
*    or under `vercel dev`.
*
* A non-empty configured API key is never replaced by OIDC, even if the key is
* invalid. An empty string option or environment variable falls through to
* OIDC; a callback must return a non-empty key. Callers wrap a failure here in a
* `GatewayAuthenticationError` ("No authentication provided").
*/ async function getGatewayAuthToken(options) {
    const resolvedApiKey = typeof options.apiKey === "string" || options.apiKey == null ? options.apiKey : await (0, __TURBOPACK__imported__module__122199__["R3"])(options.apiKey);
    if (options.apiKey != null && typeof options.apiKey !== "string" && (typeof resolvedApiKey !== "string" || !resolvedApiKey.trim())) throw new __TURBOPACK__imported__module__721833__["f"]({
        message: "AI Gateway API key must be a non-empty string."
    });
    const apiKey = (0, __TURBOPACK__imported__module__122199__["ME"])({
        settingValue: resolvedApiKey,
        environmentVariableName: "AI_GATEWAY_API_KEY"
    });
    if (apiKey) return {
        token: apiKey,
        authMethod: "api-key"
    };
    return {
        token: await (0, __TURBOPACK__imported__module__725150__["getVercelOidcToken"])(),
        authMethod: "oidc"
    };
}
function resolveGatewayRealtimeApi(modelId, options) {
    const api = options?.api;
    if (api !== void 0) {
        if (api !== "live" && api !== "realtime") throw new __TURBOPACK__imported__module__721833__["b"]({
            argument: "api",
            message: "AI Gateway realtime api must be \"live\" or \"realtime\"."
        });
        return api;
    }
    return gatewayLiveModelIds.includes(modelId) ? "live" : "realtime";
}
function assertGatewayClientSecretServerEnvironment() {
    if (typeof globalThis.window !== "undefined") throw new Error("AI Gateway client secrets must be minted server-side: minting needs your Gateway credential, which must never reach the browser. Call gateway.experimental_realtime.getToken(), gateway.experimental_transcription.getToken(), or gateway.experimental_speech.getToken() from your server and pass the returned token to the client.");
}
;
__turbopack_context__.s([
    "O",
    0,
    GatewayError,
    "a",
    0,
    createGateway,
    "i",
    0,
    GatewayAuthenticationError,
    "z",
    0,
    gateway
], 578795);
var __TURBOPACK__imported__module__122199__1 = __TURBOPACK__imported__module__122199__;
var __TURBOPACK__imported__module__721833__1 = __TURBOPACK__imported__module__721833__;
;
;
;
//#region src/error/invalid-argument-error.ts
const name$11 = "AI_InvalidArgumentError";
const marker$11 = `vercel.ai.error.${name$11}`;
const symbol$111 = Symbol.for(marker$11);
var InvalidArgumentError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ parameter, value, message }){
        super({
            name: name$11,
            message: `Invalid argument for parameter ${parameter}: ${message}`
        });
        this[symbol$111] = true;
        this.parameter = parameter;
        this.value = value;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$11);
    }
};
//#endregion
//#region src/error/invalid-tool-approval-error.ts
const name$101 = "AI_InvalidToolApprovalError";
const marker$101 = `vercel.ai.error.${name$101}`;
const symbol$101 = Symbol.for(marker$101);
var InvalidToolApprovalError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ approvalId }){
        super({
            name: name$101,
            message: `Tool approval response references unknown approvalId: "${approvalId}". No matching tool-approval-request found in message history.`
        });
        this[symbol$101] = true;
        this.approvalId = approvalId;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$101);
    }
};
//#endregion
//#region src/error/invalid-tool-approval-signature-error.ts
const name$91 = "AI_InvalidToolApprovalSignatureError";
const marker$91 = `vercel.ai.error.${name$91}`;
const symbol$91 = Symbol.for(marker$91);
var InvalidToolApprovalSignatureError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ approvalId, toolCallId, reason }){
        super({
            name: name$91,
            message: `Tool approval signature verification failed for approval "${approvalId}" (tool call "${toolCallId}"): ${reason}`
        });
        this[symbol$91] = true;
        this.approvalId = approvalId;
        this.toolCallId = toolCallId;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$91);
    }
};
//#endregion
//#region src/error/invalid-tool-input-error.ts
const name$81 = "AI_InvalidToolInputError";
const marker$81 = `vercel.ai.error.${name$81}`;
const symbol$81 = Symbol.for(marker$81);
var InvalidToolInputError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ toolInput, toolName, cause, message = `Invalid input for tool ${toolName}: ${(0, __TURBOPACK__imported__module__721833__1["Z"])(cause)}` }){
        super({
            name: name$81,
            message,
            cause
        });
        this[symbol$81] = true;
        this.toolInput = toolInput;
        this.toolName = toolName;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$81);
    }
};
//#endregion
//#region src/error/tool-call-not-found-for-approval-error.ts
const name$71 = "AI_ToolCallNotFoundForApprovalError";
const marker$71 = `vercel.ai.error.${name$71}`;
const symbol$71 = Symbol.for(marker$71);
var ToolCallNotFoundForApprovalError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ toolCallId, approvalId }){
        super({
            name: name$71,
            message: `Tool call "${toolCallId}" not found for approval request "${approvalId}".`
        });
        this[symbol$71] = true;
        this.toolCallId = toolCallId;
        this.approvalId = approvalId;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$71);
    }
};
//#endregion
//#region src/error/missing-tool-result-error.ts
const name$61 = "AI_MissingToolResultsError";
const marker$61 = `vercel.ai.error.${name$61}`;
const symbol$61 = Symbol.for(marker$61);
var MissingToolResultsError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ toolCallIds }){
        super({
            name: name$61,
            message: `Tool result${toolCallIds.length > 1 ? "s are" : " is"} missing for tool call${toolCallIds.length > 1 ? "s" : ""} ${toolCallIds.join(", ")}.`
        });
        this[symbol$61] = true;
        this.toolCallIds = toolCallIds;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$61);
    }
};
//#endregion
//#region src/error/no-output-generated-error.ts
const name$51 = "AI_NoOutputGeneratedError";
const marker$51 = `vercel.ai.error.${name$51}`;
const symbol$51 = Symbol.for(marker$51);
/**
* Thrown when no LLM output was generated, e.g. because of errors.
*/ var NoOutputGeneratedError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ message = "No output generated.", cause } = {}){
        super({
            name: name$51,
            message,
            cause
        });
        this[symbol$51] = true;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$51);
    }
};
//#endregion
//#region src/error/no-such-tool-error.ts
const name$41 = "AI_NoSuchToolError";
const marker$41 = `vercel.ai.error.${name$41}`;
const symbol$41 = Symbol.for(marker$41);
var NoSuchToolError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ toolName, availableTools, message = `Model tried to call unavailable tool '${toolName}'. ${availableTools === void 0 ? "No tools are available." : `Available tools: ${availableTools.join(", ")}.`}` }){
        super({
            name: name$41,
            message
        });
        this[symbol$41] = true;
        this.toolName = toolName;
        this.availableTools = availableTools;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$41);
    }
};
//#endregion
//#region src/error/tool-call-repair-error.ts
const name$31 = "AI_ToolCallRepairError";
const marker$31 = `vercel.ai.error.${name$31}`;
const symbol$31 = Symbol.for(marker$31);
var ToolCallRepairError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ cause, originalError, message = `Error repairing tool call: ${(0, __TURBOPACK__imported__module__721833__1["Z"])(cause)}` }){
        super({
            name: name$31,
            message,
            cause
        });
        this[symbol$31] = true;
        this.originalError = originalError;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$31);
    }
};
//#endregion
//#region src/error/unsupported-model-version-error.ts
/**
* Error that is thrown when a model with an unsupported version is used.
*/ var UnsupportedModelVersionError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor(options){
        super({
            name: "AI_UnsupportedModelVersionError",
            message: `Unsupported model version ${options.version} for provider "${options.provider}" and model "${options.modelId}". AI SDK 5 only supports models that implement specification version "v2".`
        });
        this.version = options.version;
        this.provider = options.provider;
        this.modelId = options.modelId;
    }
};
//#endregion
//#region src/prompt/invalid-data-content-error.ts
const name$21 = "AI_InvalidDataContentError";
const marker$21 = `vercel.ai.error.${name$21}`;
const symbol$21 = Symbol.for(marker$21);
var InvalidDataContentError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ content, cause, message = `Invalid data content. Expected a base64 string, Uint8Array, ArrayBuffer, or Buffer, but got ${typeof content}.` }){
        super({
            name: name$21,
            message,
            cause
        });
        this[symbol$21] = true;
        this.content = content;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$21);
    }
};
//#endregion
//#region src/prompt/invalid-message-role-error.ts
const name$12 = "AI_InvalidMessageRoleError";
const marker$12 = `vercel.ai.error.${name$12}`;
const symbol$12 = Symbol.for(marker$12);
var InvalidMessageRoleError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ role, message = `Invalid message role: '${role}'. Must be one of: "system", "user", "assistant", "tool".` }){
        super({
            name: name$12,
            message
        });
        this[symbol$12] = true;
        this.role = role;
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker$12);
    }
};
//#endregion
//#region src/util/retry-error.ts
const name1 = "AI_RetryError";
const marker1 = `vercel.ai.error.${name1}`;
const symbol1 = Symbol.for(marker1);
var RetryError = class extends __TURBOPACK__imported__module__721833__1["K"] {
    constructor({ message, reason, errors }){
        super({
            name: name1,
            message
        });
        this[symbol1] = true;
        this.reason = reason;
        this.errors = errors;
        this.lastError = errors[errors.length - 1];
    }
    static isInstance(error) {
        return __TURBOPACK__imported__module__721833__1["K"].hasMarker(error, marker1);
    }
};
//#endregion
//#region src/util/notify.ts
/**
* Notifies all provided callbacks with the given event in parallel.
* Errors in callbacks do not break the generation flow.
*/ async function notify(options) {
    await Promise.all((0, __TURBOPACK__imported__module__122199__1["jf"])(options.callbacks).map(async (callback)=>{
        try {
            await callback?.(options.event);
        } catch  {}
    }));
}
//#endregion
//#region src/logger/deprecations.ts
const deprecationCodes = /* @__PURE__ */ new Map([
    [
        "generateObject",
        "AISDK_DEP_GENERATE_OBJECT"
    ],
    [
        "streamObject",
        "AISDK_DEP_STREAM_OBJECT"
    ],
    [
        "experimental_generateSpeech",
        "AISDK_DEP_EXPERIMENTAL_GENERATE_SPEECH"
    ],
    [
        "experimental_transcribe",
        "AISDK_DEP_EXPERIMENTAL_TRANSCRIBE"
    ],
    [
        "experimental_streamTranscribe",
        "AISDK_DEP_EXPERIMENTAL_STREAM_TRANSCRIBE"
    ],
    [
        "experimental_streamTranslate",
        "AISDK_DEP_EXPERIMENTAL_STREAM_TRANSLATE"
    ],
    [
        "\"image\" content part",
        "AISDK_DEP_IMAGE_CONTENT_PART"
    ],
    [
        "\"tool-result\" content of type \"file-data\"",
        "AISDK_DEP_TOOL_RESULT_FILE_DATA"
    ],
    [
        "\"tool-result\" content of type \"file-url\"",
        "AISDK_DEP_TOOL_RESULT_FILE_URL"
    ],
    [
        "\"tool-result\" content of type \"file-id\"",
        "AISDK_DEP_TOOL_RESULT_FILE_ID"
    ],
    [
        "\"tool-result\" content of type \"file-reference\"",
        "AISDK_DEP_TOOL_RESULT_FILE_REFERENCE"
    ],
    [
        "\"tool-result\" content of type \"image-data\"",
        "AISDK_DEP_TOOL_RESULT_IMAGE_DATA"
    ],
    [
        "\"tool-result\" content of type \"image-url\"",
        "AISDK_DEP_TOOL_RESULT_IMAGE_URL"
    ],
    [
        "\"tool-result\" content of type \"image-file-id\"",
        "AISDK_DEP_TOOL_RESULT_IMAGE_FILE_ID"
    ],
    [
        "\"tool-result\" content of type \"image-file-reference\"",
        "AISDK_DEP_TOOL_RESULT_IMAGE_FILE_REFERENCE"
    ],
    [
        "rawInput in output-error UI message parts",
        "AISDK_DEP_UI_MESSAGE_RAW_INPUT"
    ]
]);
/**
* Escape punctuation and UTF-16 code units without losing case or collapsing
* distinct settings. Underscores are escaped too, so `__` separates code parts.
*/ function encodeCodePart(value) {
    return value.replace(/[^a-zA-Z0-9]/g, (character)=>`_${character.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`);
}
function getDeprecationCode({ setting, provider }) {
    if (provider == null) return deprecationCodes.get(setting) ?? `AISDK_DEP_SETTING_${encodeCodePart(setting)}`;
    return `AISDK_DEP_PROVIDER_${encodeCodePart(provider)}__${encodeCodePart(setting)}`;
}
//#endregion
//#region src/logger/log-warnings.ts
/**
* Formats a warning object into a human-readable string with clear AI SDK branding.
*
* @param options - The options for formatting the warning.
* @param options.warning - The warning to format.
* @param options.provider - The provider id used for the call, if scoped to a specific provider.
* @param options.model - The model id used for the call, if scoped to a specific provider.
* @returns A formatted warning message string.
*/ function formatWarning({ warning, provider, model }) {
    const prefix = `AI SDK Warning${provider != null && model != null ? ` (${provider} / ${model})` : ""}:`;
    switch(warning.type){
        case "unsupported":
            {
                let message = `${prefix} The feature "${warning.feature}" is not supported.`;
                if (warning.details) message += ` ${warning.details}`;
                return message;
            }
        case "compatibility":
            {
                let message = `${prefix} The feature "${warning.feature}" is used in a compatibility mode.`;
                if (warning.details) message += ` ${warning.details}`;
                return message;
            }
        case "deprecated":
            return `${prefix} Deprecated: "${warning.setting}". ${warning.message}`;
        case "other":
            return `${prefix} ${warning.message}`;
        default:
            return `${prefix} ${JSON.stringify(warning, null, 2)}`;
    }
}
const FIRST_WARNING_INFO_MESSAGE = "AI SDK Warning System: To turn off warning logging, set the AI_SDK_LOG_WARNINGS global to false.";
let hasLoggedBefore = false;
const emittedDeprecationCodes = /* @__PURE__ */ new Set();
function emitWarning({ message, type, code }) {
    if (typeof __TURBOPACK__imported__module__247167__["default"] !== "undefined" && typeof __TURBOPACK__imported__module__247167__["default"].emitWarning === "function") __TURBOPACK__imported__module__247167__["default"].emitWarning(message, code == null ? {
        type
    } : {
        type,
        code
    });
    else console.warn(code == null ? message : `[${code}] ${message}`);
}
/**
* Logs warnings to the console or uses a custom logger if configured.
*
* The behavior can be customized via the `AI_SDK_LOG_WARNINGS` global variable:
* - If set to `false`, warnings are suppressed.
* - If set to a function, that function is called with the warnings.
* - Otherwise, warnings use `process.emitWarning` when available, falling back
*   to `console.warn`. Deprecations have stable codes and are emitted once per
*   code by the default logger. Custom loggers receive every warning.
*
* @param options - The options containing warnings and context.
* @param options.warnings - The warnings to log.
* @param options.provider - The provider id used for the call, if scoped to a specific provider.
* @param options.model - The model id used for the call, if scoped to a specific provider.
*/ const logWarnings = (options)=>{
    if (options.warnings.length === 0) return;
    const logger = globalThis.AI_SDK_LOG_WARNINGS;
    if (logger === false) return;
    if (typeof logger === "function") {
        logger(options);
        return;
    }
    if (!hasLoggedBefore) {
        hasLoggedBefore = true;
        emitWarning({
            message: FIRST_WARNING_INFO_MESSAGE,
            type: "Warning"
        });
    }
    for (const warning of options.warnings){
        const code = warning.type === "deprecated" ? getDeprecationCode({
            setting: warning.setting,
            provider: options.provider
        }) : void 0;
        if (code != null) {
            if (emittedDeprecationCodes.has(code)) continue;
            emittedDeprecationCodes.add(code);
        }
        emitWarning({
            message: formatWarning({
                warning,
                provider: options.provider,
                model: options.model
            }),
            type: warning.type === "deprecated" ? "DeprecationWarning" : "Warning",
            code
        });
    }
};
//#endregion
//#region src/logger/create-log-warnings.ts
function createLogWarnings(onWarning) {
    if (onWarning == null) return logWarnings;
    return (options)=>{
        if (options.warnings.length > 0) notify({
            event: options,
            callbacks: onWarning
        });
    };
}
//#endregion
//#region src/util/log-v2-compatibility-warning.ts
function logV2CompatibilityWarning({ provider, modelId, onWarning }) {
    createLogWarnings(onWarning)({
        warnings: [
            {
                type: "compatibility",
                feature: "specificationVersion",
                details: `Using v2 specification compatibility mode. Some features may not be available.`
            }
        ],
        provider,
        model: modelId
    });
}
//#endregion
//#region src/model/as-embedding-model-v3.ts
function asEmbeddingModelV3(model) {
    if (model.specificationVersion === "v3") return model;
    logV2CompatibilityWarning({
        provider: model.provider,
        modelId: model.modelId
    });
    return new Proxy(model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v3";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-embedding-model-v4.ts
function asEmbeddingModelV4(model) {
    if (model.specificationVersion === "v4") return model;
    const v3Model = model.specificationVersion === "v2" ? asEmbeddingModelV3(model) : model;
    return new Proxy(v3Model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v4";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-image-model-v3.ts
function asImageModelV3(model) {
    if (model.specificationVersion === "v3") return model;
    logV2CompatibilityWarning({
        provider: model.provider,
        modelId: model.modelId
    });
    return new Proxy(model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v3";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-image-model-v4.ts
function asImageModelV4(model) {
    if (model.specificationVersion === "v4") return model;
    const v3Model = model.specificationVersion === "v2" ? asImageModelV3(model) : model;
    return new Proxy(v3Model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v4";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-language-model-v3.ts
function asLanguageModelV3(model, onWarning) {
    if (model.specificationVersion === "v3") return model;
    logV2CompatibilityWarning({
        provider: model.provider,
        modelId: model.modelId,
        onWarning
    });
    return new Proxy(model, {
        get (target, prop) {
            switch(prop){
                case "specificationVersion":
                    return "v3";
                case "doGenerate":
                    return async (...args)=>{
                        const result = await target.doGenerate(...args);
                        return {
                            ...result,
                            finishReason: convertV2FinishReasonToV3(result.finishReason),
                            usage: convertV2UsageToV3(result.usage)
                        };
                    };
                case "doStream":
                    return async (...args)=>{
                        const result = await target.doStream(...args);
                        return {
                            ...result,
                            stream: convertV2StreamToV3(result.stream)
                        };
                    };
                default:
                    return target[prop];
            }
        }
    });
}
function convertV2StreamToV3(stream) {
    return stream.pipeThrough(new TransformStream({
        transform (chunk, controller) {
            switch(chunk.type){
                case "finish":
                    controller.enqueue({
                        ...chunk,
                        finishReason: convertV2FinishReasonToV3(chunk.finishReason),
                        usage: convertV2UsageToV3(chunk.usage)
                    });
                    break;
                default:
                    controller.enqueue(chunk);
            }
        }
    }));
}
function convertV2FinishReasonToV3(finishReason) {
    return {
        unified: finishReason === "unknown" ? "other" : finishReason,
        raw: void 0
    };
}
function convertV2UsageToV3(usage) {
    return {
        inputTokens: {
            total: usage.inputTokens,
            noCache: void 0,
            cacheRead: usage.cachedInputTokens,
            cacheWrite: void 0
        },
        outputTokens: {
            total: usage.outputTokens,
            text: void 0,
            reasoning: usage.reasoningTokens
        },
        raw: usage.totalTokens == null ? void 0 : {
            totalTokens: usage.totalTokens
        }
    };
}
//#endregion
//#region src/model/as-language-model-v4.ts
function asLanguageModelV4(model, onWarning) {
    if (model.specificationVersion === "v4") return model;
    const v3Model = model.specificationVersion === "v2" ? asLanguageModelV3(model, onWarning) : model;
    return new Proxy(v3Model, {
        get (target, prop) {
            switch(prop){
                case "specificationVersion":
                    return "v4";
                case "doGenerate":
                    return async (options)=>{
                        const result = await target.doGenerate({
                            ...options,
                            prompt: convertV4PromptToV3(options.prompt)
                        });
                        return {
                            ...result,
                            content: result.content.map(convertV3ContentToV4)
                        };
                    };
                case "doStream":
                    return async (options)=>{
                        const result = await target.doStream({
                            ...options,
                            prompt: convertV4PromptToV3(options.prompt)
                        });
                        return {
                            ...result,
                            stream: convertV3StreamToV4(result.stream)
                        };
                    };
                default:
                    return target[prop];
            }
        }
    });
}
function convertV4PromptToV3(prompt) {
    return prompt.map((message)=>{
        if (message.role === "system") return message;
        return {
            ...message,
            content: message.content.map((part)=>{
                switch(part.type){
                    case "file":
                        return {
                            ...part,
                            data: convertV4FileDataToV3(part.data)
                        };
                    case "tool-result":
                        return {
                            ...part,
                            output: convertV4ToolResultOutputToV3(part.output)
                        };
                    default:
                        return part;
                }
            })
        };
    });
}
function convertV4FileDataToV3(data) {
    switch(data.type){
        case "data":
            return data.data;
        case "url":
            return data.url;
        case "reference":
        case "text":
            return data;
    }
}
function convertV4ToolResultOutputToV3(output) {
    if (output.type !== "content") return output;
    return {
        ...output,
        value: output.value.map((part)=>{
            if (part.type !== "file") return part;
            switch(part.data.type){
                case "data":
                    return {
                        type: "file-data",
                        data: typeof part.data.data === "string" ? part.data.data : (0, __TURBOPACK__imported__module__122199__1["t7"])(part.data.data),
                        mediaType: part.mediaType,
                        filename: part.filename,
                        providerOptions: part.providerOptions
                    };
                case "url":
                    return {
                        type: "file-url",
                        url: part.data.url.toString(),
                        providerOptions: part.providerOptions
                    };
                case "reference":
                    return {
                        type: "file-id",
                        fileId: part.data.reference,
                        providerOptions: part.providerOptions
                    };
                case "text":
                    return part;
            }
        })
    };
}
function convertV3ContentToV4(content) {
    return content.type === "file" ? {
        ...content,
        data: {
            type: "data",
            data: content.data
        }
    } : content;
}
function convertV3StreamToV4(stream) {
    return stream.pipeThrough(new TransformStream({
        transform (chunk, controller) {
            controller.enqueue(chunk.type === "file" ? {
                ...chunk,
                data: {
                    type: "data",
                    data: chunk.data
                }
            } : chunk);
        }
    }));
}
//#endregion
//#region src/model/as-reranking-model-v4.ts
function asRerankingModelV4(model) {
    if (model.specificationVersion === "v4") return model;
    return new Proxy(model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v4";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-speech-model-v3.ts
function asSpeechModelV3(model) {
    if (model.specificationVersion === "v3") return model;
    logV2CompatibilityWarning({
        provider: model.provider,
        modelId: model.modelId
    });
    return new Proxy(model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v3";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-speech-model-v4.ts
function asSpeechModelV4(model) {
    if (model.specificationVersion === "v4") return model;
    const v3Model = model.specificationVersion === "v2" ? asSpeechModelV3(model) : model;
    return new Proxy(v3Model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v4";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-transcription-model-v3.ts
function asTranscriptionModelV3(model) {
    if (model.specificationVersion === "v3") return model;
    logV2CompatibilityWarning({
        provider: model.provider,
        modelId: model.modelId
    });
    return new Proxy(model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v3";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-transcription-model-v4.ts
function asTranscriptionModelV4(model) {
    if (model.specificationVersion === "v4") return model;
    const v3Model = model.specificationVersion === "v2" ? asTranscriptionModelV3(model) : model;
    return new Proxy(v3Model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v4";
            if (prop === "doGenerate") return async ({ timestampGranularities, ...options })=>{
                const result = await target.doGenerate.call(model, options);
                if (!timestampGranularities?.length) return result;
                return {
                    ...result,
                    warnings: [
                        ...result.warnings,
                        {
                            type: "unsupported",
                            feature: "timestampGranularities",
                            details: `Shared timestamp granularities are not supported by ${model.specificationVersion} transcription models.`
                        }
                    ]
                };
            };
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-video-model-v4.ts
function asVideoModelV4(model) {
    if (model.specificationVersion === "v4") return model;
    return new Proxy(model, {
        get (target, prop) {
            if (prop === "specificationVersion") return "v4";
            return target[prop];
        }
    });
}
//#endregion
//#region src/model/as-provider-v3.ts
function asProviderV3(provider) {
    if ("specificationVersion" in provider && provider.specificationVersion === "v3") return provider;
    const v2Provider = provider;
    return {
        specificationVersion: "v3",
        languageModel: (modelId)=>asLanguageModelV3(v2Provider.languageModel(modelId)),
        embeddingModel: (modelId)=>asEmbeddingModelV3(v2Provider.textEmbeddingModel(modelId)),
        imageModel: (modelId)=>asImageModelV3(v2Provider.imageModel(modelId)),
        transcriptionModel: v2Provider.transcriptionModel ? (modelId)=>asTranscriptionModelV3(v2Provider.transcriptionModel(modelId)) : void 0,
        speechModel: v2Provider.speechModel ? (modelId)=>asSpeechModelV3(v2Provider.speechModel(modelId)) : void 0,
        rerankingModel: void 0
    };
}
//#endregion
//#region src/model/as-provider-v4.ts
function asProviderV4(provider) {
    if ("specificationVersion" in provider && provider.specificationVersion === "v4") return provider;
    const v3Provider = !("specificationVersion" in provider) || provider.specificationVersion !== "v3" ? asProviderV3(provider) : provider;
    return {
        specificationVersion: "v4",
        languageModel: (modelId)=>asLanguageModelV4(v3Provider.languageModel(modelId)),
        embeddingModel: (modelId)=>asEmbeddingModelV4(v3Provider.embeddingModel(modelId)),
        imageModel: (modelId)=>asImageModelV4(v3Provider.imageModel(modelId)),
        transcriptionModel: v3Provider.transcriptionModel ? (modelId)=>asTranscriptionModelV4(v3Provider.transcriptionModel(modelId)) : void 0,
        speechModel: v3Provider.speechModel ? (modelId)=>asSpeechModelV4(v3Provider.speechModel(modelId)) : void 0,
        rerankingModel: v3Provider.rerankingModel ? (modelId)=>asRerankingModelV4(v3Provider.rerankingModel(modelId)) : void 0
    };
}
//#endregion
//#region src/model/resolve-model.ts
function resolveLanguageModel(model, onWarning) {
    if (typeof model === "string") return asLanguageModelV4((globalThis.AI_SDK_DEFAULT_PROVIDER ?? gateway).languageModel(model), onWarning);
    if (![
        "v4",
        "v3",
        "v2"
    ].includes(model.specificationVersion)) {
        const unsupportedModel = model;
        throw new UnsupportedModelVersionError({
            version: unsupportedModel.specificationVersion,
            provider: unsupportedModel.provider,
            modelId: unsupportedModel.modelId
        });
    }
    return asLanguageModelV4(model, onWarning);
}
function resolveEmbeddingModel(model) {
    if (typeof model === "string") return getGlobalProvider().embeddingModel(model);
    if (![
        "v4",
        "v3",
        "v2"
    ].includes(model.specificationVersion)) {
        const unsupportedModel = model;
        throw new UnsupportedModelVersionError({
            version: unsupportedModel.specificationVersion,
            provider: unsupportedModel.provider,
            modelId: unsupportedModel.modelId
        });
    }
    return asEmbeddingModelV4(model);
}
function resolveTranscriptionModel(model) {
    if (typeof model === "string") return getGlobalProvider().transcriptionModel?.(model);
    if (![
        "v4",
        "v3",
        "v2"
    ].includes(model.specificationVersion)) {
        const unsupportedModel = model;
        throw new UnsupportedModelVersionError({
            version: unsupportedModel.specificationVersion,
            provider: unsupportedModel.provider,
            modelId: unsupportedModel.modelId
        });
    }
    return asTranscriptionModelV4(model);
}
function resolveSpeechTranslationModel(model) {
    if (typeof model === "string") {
        const provider = globalThis.AI_SDK_DEFAULT_PROVIDER ?? gateway;
        const speechTranslationModel = provider.speechTranslationModel;
        if (!speechTranslationModel) throw new Error("The default provider does not support speech translation models. Please pass a provider model instance that implements the experimental speech translation model specification.");
        return speechTranslationModel.call(provider, model);
    }
    if (model.specificationVersion !== "v4") {
        const unsupportedModel = model;
        throw new UnsupportedModelVersionError({
            version: unsupportedModel.specificationVersion,
            provider: unsupportedModel.provider,
            modelId: unsupportedModel.modelId
        });
    }
    return model;
}
function resolveSpeechModel(model) {
    if (typeof model === "string") return getGlobalProvider().speechModel?.(model);
    if (![
        "v4",
        "v3",
        "v2"
    ].includes(model.specificationVersion)) {
        const unsupportedModel = model;
        throw new UnsupportedModelVersionError({
            version: unsupportedModel.specificationVersion,
            provider: unsupportedModel.provider,
            modelId: unsupportedModel.modelId
        });
    }
    return asSpeechModelV4(model);
}
function resolveImageModel(model) {
    if (typeof model === "string") return getGlobalProvider().imageModel(model);
    if (![
        "v4",
        "v3",
        "v2"
    ].includes(model.specificationVersion)) {
        const unsupportedModel = model;
        throw new UnsupportedModelVersionError({
            version: unsupportedModel.specificationVersion,
            provider: unsupportedModel.provider,
            modelId: unsupportedModel.modelId
        });
    }
    return asImageModelV4(model);
}
function resolveVideoModel(model) {
    if (typeof model === "string") {
        const provider = globalThis.AI_SDK_DEFAULT_PROVIDER ?? gateway;
        const videoModel = provider.videoModel;
        if (!videoModel) throw new Error("The default provider does not support video models. Please use a Experimental_VideoModelV4 object from a provider (e.g., vertex.video(\"model-id\")).");
        return videoModel.call(provider, model);
    }
    if (![
        "v4",
        "v3"
    ].includes(model.specificationVersion)) {
        const unsupportedModel = model;
        throw new UnsupportedModelVersionError({
            version: unsupportedModel.specificationVersion,
            provider: unsupportedModel.provider,
            modelId: unsupportedModel.modelId
        });
    }
    return asVideoModelV4(model);
}
function resolveRerankingModel(model) {
    if (typeof model === "string") {
        const provider = getGlobalProvider();
        const rerankingModel = provider.rerankingModel;
        if (!rerankingModel) throw new Error("The default provider does not support reranking models. Please use a RerankingModel object from a provider (e.g., gateway.rerankingModel(\"model-id\")).");
        return rerankingModel.call(provider, model);
    }
    if (model.specificationVersion !== "v4" && model.specificationVersion !== "v3") {
        const unsupportedModel = model;
        throw new UnsupportedModelVersionError({
            version: unsupportedModel.specificationVersion,
            provider: unsupportedModel.provider,
            modelId: unsupportedModel.modelId
        });
    }
    return asRerankingModelV4(model);
}
function resolveDecisionModel(model) {
    if (typeof model === "string") {
        const provider = globalThis.AI_SDK_DEFAULT_PROVIDER ?? gateway;
        const factory = provider.decisionModel ?? provider.evaluationModel;
        if (typeof factory !== "function") throw new __TURBOPACK__imported__module__721833__1["M"]({
            modelId: model,
            modelType: "decisionModel",
            message: "The default provider does not support decision models. Pass a decision model instance or configure AI_SDK_DEFAULT_PROVIDER with a decisionModel method."
        });
        const resolvedModel = factory.call(provider, model);
        if (resolvedModel == null) throw new __TURBOPACK__imported__module__721833__1["M"]({
            modelId: model,
            modelType: "decisionModel"
        });
        model = resolvedModel;
    }
    if (model.specificationVersion !== "v4") throw new UnsupportedModelVersionError({
        version: model.specificationVersion,
        provider: model.provider,
        modelId: model.modelId
    });
    if ("doDecide" in model) return model;
    const legacyModel = model;
    return {
        specificationVersion: legacyModel.specificationVersion,
        provider: legacyModel.provider,
        modelId: legacyModel.modelId,
        supportedQuestionTypes: legacyModel.supportedQuestionTypes,
        doDecide: (options)=>legacyModel.doEvaluate(options)
    };
}
function resolveExtractionModel(model) {
    if (typeof model === "string") {
        const provider = globalThis.AI_SDK_DEFAULT_PROVIDER ?? gateway;
        if (typeof provider.extractionModel !== "function") throw new __TURBOPACK__imported__module__721833__1["M"]({
            modelId: model,
            modelType: "extractionModel",
            message: "The default provider does not support extraction models. Pass an extraction model instance or configure AI_SDK_DEFAULT_PROVIDER with an extractionModel method."
        });
        const resolvedModel = provider.extractionModel(model);
        if (resolvedModel == null) throw new __TURBOPACK__imported__module__721833__1["M"]({
            modelId: model,
            modelType: "extractionModel"
        });
        model = resolvedModel;
    }
    const version = model.specificationVersion;
    if (version !== "v4") throw new UnsupportedModelVersionError({
        version,
        provider: model.provider,
        modelId: model.modelId
    });
    return model;
}
function getGlobalProvider() {
    return asProviderV4(globalThis.AI_SDK_DEFAULT_PROVIDER ?? gateway);
}
/** Internal adapter for deprecated provider factories. */ function asEvaluationModel(model) {
    if ("doEvaluate" in model && typeof model.doEvaluate === "function") return model;
    return {
        specificationVersion: model.specificationVersion,
        provider: model.provider,
        modelId: model.modelId,
        supportedQuestionTypes: model.supportedQuestionTypes,
        doDecide: (options)=>model.doDecide(options),
        doEvaluate: (options)=>model.doDecide(options)
    };
}
//#endregion
//#region src/version.ts
const VERSION1 = "7.1.3";
//#endregion
//#region src/util/download/download.ts
/**
* Download a file from a URL.
*
* @param url - The URL to download from.
* @param maxBytes - Maximum allowed download size in bytes. Defaults to 100 MiB.
* @param abortSignal - An optional abort signal to cancel the download.
* @param fetch - An optional fetch transport.
* @returns The downloaded data and media type.
*
* @throws DownloadError if the download fails or exceeds maxBytes.
*/ const download = async ({ url, maxBytes, abortSignal, fetch })=>{
    const urlText = url.toString();
    try {
        const headers = (0, __TURBOPACK__imported__module__122199__1["VJ"])({}, `ai-sdk/${VERSION1}`, (0, __TURBOPACK__imported__module__122199__1["$J"])());
        const response = await (0, __TURBOPACK__imported__module__122199__1["SE"])({
            url: urlText,
            headers,
            abortSignal,
            fetch
        });
        if (!response.ok) {
            await (0, __TURBOPACK__imported__module__122199__1["Ii"])(response);
            throw new __TURBOPACK__imported__module__122199__1["jK"]({
                url: urlText,
                statusCode: response.status,
                statusText: response.statusText
            });
        }
        return {
            data: await (0, __TURBOPACK__imported__module__122199__1["QE"])({
                response,
                url: urlText,
                maxBytes: maxBytes ?? __TURBOPACK__imported__module__122199__1["Dk"]
            }),
            mediaType: response.headers.get("content-type") ?? void 0
        };
    } catch (error) {
        if (__TURBOPACK__imported__module__122199__1["jK"].isInstance(error)) throw error;
        throw new __TURBOPACK__imported__module__122199__1["jK"]({
            url: urlText,
            cause: error
        });
    }
};
//#endregion
//#region src/util/download/download-function.ts
/**
* Default download function.
* Downloads the file if it is not supported by the model.
*/ const createDefaultDownloadFunction = (download$2 = download, abortSignal)=>(requestedDownloads)=>Promise.all(requestedDownloads.map(async (requestedDownload)=>requestedDownload.isUrlSupportedByModel ? null : await download$2({
                ...requestedDownload,
                abortSignal: abortSignal ?? requestedDownload.abortSignal
            })));
//#endregion
//#region src/util/merge-objects.ts
/**
* Deeply merges two objects together.
* - Properties from the `overrides` object override those in the `base` object with the same key.
* - For nested objects, the merge is performed recursively (deep merge).
* - Arrays are replaced, not merged.
* - Primitive values are replaced.
* - If both `base` and `overrides` are undefined, returns undefined.
* - If one of `base` or `overrides` is undefined, returns the other.
*
* @param base The target object to merge into
* @param overrides The source object to merge from
* @returns A new object with the merged properties, or undefined if both inputs are undefined
*/ function mergeObjects(base, overrides) {
    if (base === void 0 && overrides === void 0) return;
    if (base === void 0) return overrides;
    if (overrides === void 0) return base;
    const result = {
        ...base
    };
    for(const key in overrides){
        if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
        if (Object.prototype.hasOwnProperty.call(overrides, key)) {
            const overridesValue = overrides[key];
            if (overridesValue === void 0) continue;
            const baseValue = key in base ? base[key] : void 0;
            const isSourceObject = overridesValue !== null && typeof overridesValue === "object" && !Array.isArray(overridesValue) && !(overridesValue instanceof Date) && !(overridesValue instanceof RegExp);
            const isTargetObject = baseValue !== null && baseValue !== void 0 && typeof baseValue === "object" && !Array.isArray(baseValue) && !(baseValue instanceof Date) && !(baseValue instanceof RegExp);
            if (isSourceObject && isTargetObject) result[key] = mergeObjects(baseValue, overridesValue);
            else result[key] = overridesValue;
        }
    }
    return result;
}
//#endregion
//#region src/prompt/data-content.ts
/**
* Converts data content to a base64-encoded string.
*
* @param content - Data content to convert.
* @returns Base64-encoded string.
*/ function convertDataContentToBase64String(content) {
    if (typeof content === "string") return content;
    return (0, __TURBOPACK__imported__module__122199__1["t7"])(convertDataContentToUint8Array(content));
}
/**
* Converts data content to a Uint8Array.
*
* @param content - Data content to convert.
* @returns Uint8Array.
*/ function convertDataContentToUint8Array(content) {
    if ((0, __TURBOPACK__imported__module__122199__1["R_"])(content)) {
        if (content instanceof Uint8Array) return content;
        const { buffer, byteOffset, byteLength } = content;
        return new Uint8Array(buffer, byteOffset, byteLength);
    }
    if (typeof content === "string") try {
        return (0, __TURBOPACK__imported__module__122199__1["d_"])(content);
    } catch (error) {
        throw new InvalidDataContentError({
            message: "Invalid data content. Content string is not a base64-encoded media.",
            content,
            cause: error
        });
    }
    if ((0, __TURBOPACK__imported__module__122199__1["LG"])(content)) return new Uint8Array(content);
    throw new InvalidDataContentError({
        content
    });
}
//#endregion
//#region src/prompt/split-data-url.ts
function splitDataUrl(dataUrl) {
    try {
        const [header, base64Content] = dataUrl.split(",");
        return {
            mediaType: header.split(";")[0].split(":")[1],
            base64Content
        };
    } catch  {
        return {
            mediaType: void 0,
            base64Content: void 0
        };
    }
}
//#endregion
//#region src/prompt/file-part-data.ts
function isTaggedFileData(value) {
    if (typeof value !== "object" || value === null) return false;
    const type = value.type;
    return type === "data" || type === "url" || type === "reference" || type === "text";
}
function convertUrlToFilePartData(url, originalUrl) {
    if (url.protocol === "data:") {
        const { mediaType, base64Content } = splitDataUrl(url.toString());
        if (mediaType == null || base64Content == null) throw new InvalidDataContentError({
            content: url,
            message: `Invalid data URL format in content ${url.toString()}`
        });
        return {
            data: {
                type: "data",
                data: base64Content
            },
            mediaType
        };
    }
    return {
        data: {
            type: "url",
            url,
            ...originalUrl != null ? {
                originalUrl
            } : {}
        },
        mediaType: void 0
    };
}
function convertUrlStringToFilePartData(content) {
    const result = convertUrlToFilePartData(new URL(content));
    if (result.data.type === "url" && result.data.url.toString() !== content) result.data.originalUrl = content;
    return result;
}
function convertInlineDataToFilePartData(content) {
    if ((0, __TURBOPACK__imported__module__122199__1["R_"])(content) || (0, __TURBOPACK__imported__module__122199__1["LG"])(content)) return {
        data: {
            type: "data",
            data: convertDataContentToUint8Array(content)
        },
        mediaType: void 0
    };
    if ((0, __TURBOPACK__imported__module__122199__1["Ib"])(content)) return {
        data: {
            type: "data",
            data: new Uint8Array(content)
        },
        mediaType: void 0
    };
    return {
        data: {
            type: "data",
            data: content
        },
        mediaType: void 0
    };
}
/**
* Converts any legacy-or-tagged top-level `FilePart.data` /
* `ReasoningFilePart.data` value into the tagged v4 provider prompt shape.
*
* Returns the tagged `data` together with the resolved mediaType (extracted
* from a `data:` URL when applicable).
*/ function convertToLanguageModelV4FilePart(content) {
    if (isTaggedFileData(content)) switch(content.type){
        case "data":
            if (typeof content.data === "string" && content.data.startsWith("data:")) throw new InvalidDataContentError({
                content: content.data,
                message: "Data URLs are not valid inline data. Pass them as { type: \"url\", url } instead."
            });
            return convertInlineDataToFilePartData(content.data);
        case "url":
            return convertUrlToFilePartData(content.url, content.originalUrl);
        case "reference":
            return {
                data: {
                    type: "reference",
                    reference: content.reference
                },
                mediaType: void 0
            };
        case "text":
            return {
                data: {
                    type: "text",
                    text: content.text
                },
                mediaType: void 0
            };
    }
    if (content instanceof URL) return convertUrlToFilePartData(content);
    if (typeof content === "string") try {
        return convertUrlStringToFilePartData(content);
    } catch  {
        return convertInlineDataToFilePartData(content);
    }
    if ((0, __TURBOPACK__imported__module__122199__1["R_"])(content) || (0, __TURBOPACK__imported__module__122199__1["LG"])(content)) return convertInlineDataToFilePartData(content);
    if ((0, __TURBOPACK__imported__module__122199__1["aO"])(content)) return {
        data: {
            type: "reference",
            reference: content
        },
        mediaType: void 0
    };
    return convertInlineDataToFilePartData(content);
}
//#endregion
//#region src/prompt/convert-to-language-model-prompt.ts
async function convertToLanguageModelPrompt({ prompt, supportedUrls, download, abortSignal, provider, warnings }) {
    const downloadedAssets = await downloadAssets(prompt.messages, download ?? createDefaultDownloadFunction(void 0, abortSignal), supportedUrls, abortSignal);
    const messages = [
        ...prompt.instructions != null ? typeof prompt.instructions === "string" ? [
            {
                role: "system",
                content: prompt.instructions
            }
        ] : (0, __TURBOPACK__imported__module__122199__1["jf"])(prompt.instructions).map((message)=>({
                role: "system",
                content: message.content,
                providerOptions: message.providerOptions
            })) : [],
        ...prompt.messages.map((message)=>convertToLanguageModelMessage({
                message,
                downloadedAssets,
                provider,
                warnings
            }))
    ];
    const combinedMessages = [];
    for (const message of messages){
        if (message.role !== "tool") {
            combinedMessages.push(message);
            continue;
        }
        const lastCombinedMessage = combinedMessages.at(-1);
        if (lastCombinedMessage?.role === "tool") {
            const lastContentPart = lastCombinedMessage.content.at(-1);
            if (lastContentPart != null && lastCombinedMessage.providerOptions != null) lastContentPart.providerOptions = mergeObjects(lastCombinedMessage.providerOptions, lastContentPart.providerOptions);
            lastCombinedMessage.content.push(...message.content);
            lastCombinedMessage.providerOptions = lastContentPart == null ? mergeObjects(lastCombinedMessage.providerOptions, message.providerOptions) : message.providerOptions;
        } else combinedMessages.push(message);
    }
    const toolCallIds = /* @__PURE__ */ new Set();
    for (const message of combinedMessages)switch(message.role){
        case "assistant":
            for (const content of message.content)if (content.type === "tool-call" && !content.providerExecuted) toolCallIds.add(content.toolCallId);
            break;
        case "tool":
            for (const content of message.content)if (content.type === "tool-result") toolCallIds.delete(content.toolCallId);
            break;
        case "user":
        case "system":
            if (toolCallIds.size > 0) throw new MissingToolResultsError({
                toolCallIds: Array.from(toolCallIds)
            });
    }
    if (toolCallIds.size > 0) throw new MissingToolResultsError({
        toolCallIds: Array.from(toolCallIds)
    });
    return combinedMessages.filter((message)=>message.role !== "tool" || message.content.length > 0);
}
/**
* Convert a ModelMessage to a LanguageModelV4Message.
*
* @param message - The ModelMessage to convert.
* @param downloadedAssets - A map of URLs to their downloaded data. Only
* available if the model does not support URLs, null otherwise.
*/ function convertToLanguageModelMessage({ message, downloadedAssets, provider, warnings: collectedWarnings }) {
    const warnings = collectedWarnings ?? [];
    const role = message.role;
    switch(role){
        case "system":
            return {
                role: "system",
                content: message.content,
                providerOptions: message.providerOptions
            };
        case "user":
            {
                if (typeof message.content === "string") return {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: message.content
                        }
                    ],
                    providerOptions: message.providerOptions
                };
                const converted = {
                    role: "user",
                    content: message.content.map((part)=>{
                        if (part.type === "image") warnings.push({
                            type: "deprecated",
                            setting: "\"image\" content part",
                            message: `The "image" content part type is deprecated. Use a "file" part with mediaType: 'image' (or a more specific image/* subtype) instead.`
                        });
                        return convertImagePartToFilePart(part);
                    }).map((part)=>convertPartToLanguageModelPart(part, downloadedAssets)).filter((part)=>part.type !== "text" || part.text !== ""),
                    providerOptions: message.providerOptions
                };
                if (collectedWarnings == null && warnings.length > 0) logWarnings({
                    warnings
                });
                return converted;
            }
        case "assistant":
            {
                if (typeof message.content === "string") return {
                    role: "assistant",
                    content: [
                        {
                            type: "text",
                            text: message.content
                        }
                    ],
                    providerOptions: message.providerOptions
                };
                const converted = {
                    role: "assistant",
                    content: message.content.filter((part)=>part.type !== "text" || part.text !== "" || part.providerOptions != null).filter((part)=>part.type !== "tool-approval-request").map((part)=>{
                        const providerOptions = part.providerOptions;
                        switch(part.type){
                            case "custom":
                                return {
                                    type: "custom",
                                    kind: part.kind,
                                    providerOptions
                                };
                            case "file":
                                {
                                    const { data, mediaType } = convertToLanguageModelV4FilePart(part.data);
                                    return {
                                        type: "file",
                                        data,
                                        filename: part.filename,
                                        mediaType: mediaType ?? part.mediaType,
                                        providerOptions
                                    };
                                }
                            case "reasoning":
                                return {
                                    type: "reasoning",
                                    text: part.text,
                                    providerOptions
                                };
                            case "reasoning-file":
                                {
                                    const { data, mediaType } = convertToLanguageModelV4FilePart(part.data);
                                    if (data.type !== "data" && data.type !== "url") throw new Error(`Unsupported reasoning-file data type: ${data.type}`);
                                    return {
                                        type: "reasoning-file",
                                        data,
                                        mediaType: mediaType ?? part.mediaType,
                                        providerOptions
                                    };
                                }
                            case "text":
                                return {
                                    type: "text",
                                    text: part.text,
                                    providerOptions
                                };
                            case "tool-call":
                                return {
                                    type: "tool-call",
                                    toolCallId: part.toolCallId,
                                    toolName: part.toolName,
                                    input: part.input,
                                    providerExecuted: part.providerExecuted,
                                    providerOptions
                                };
                            case "tool-result":
                                return {
                                    type: "tool-result",
                                    toolCallId: part.toolCallId,
                                    toolName: part.toolName,
                                    output: mapToolResultOutput({
                                        output: part.output,
                                        provider,
                                        warnings,
                                        downloadedAssets
                                    }),
                                    providerOptions
                                };
                        }
                    }),
                    providerOptions: message.providerOptions
                };
                if (collectedWarnings == null && warnings.length > 0) logWarnings({
                    warnings
                });
                return converted;
            }
        case "tool":
            {
                const converted = {
                    role: "tool",
                    content: message.content.filter((part)=>part.type !== "tool-approval-response" || part.providerExecuted).map((part)=>{
                        switch(part.type){
                            case "tool-result":
                                return {
                                    type: "tool-result",
                                    toolCallId: part.toolCallId,
                                    toolName: part.toolName,
                                    output: mapToolResultOutput({
                                        output: part.output,
                                        provider,
                                        warnings,
                                        downloadedAssets
                                    }),
                                    providerOptions: part.providerOptions
                                };
                            case "tool-approval-response":
                                return {
                                    type: "tool-approval-response",
                                    approvalId: part.approvalId,
                                    approved: part.approved,
                                    reason: part.reason
                                };
                        }
                    }),
                    providerOptions: message.providerOptions
                };
                if (collectedWarnings == null && warnings.length > 0) logWarnings({
                    warnings
                });
                return converted;
            }
        default:
            throw new InvalidMessageRoleError({
                role
            });
    }
}
function convertImagePartToFilePart(part) {
    if (part.type !== "image") return part;
    return {
        type: "file",
        data: part.image,
        mediaType: part.mediaType ?? "image",
        providerOptions: part.providerOptions
    };
}
/**
* Downloads files from URLs in the user messages.
*/ async function downloadAssets(messages, download, supportedUrls, abortSignal) {
    const downloadableFiles = [];
    for (const message of messages){
        if (message.role === "user" && Array.isArray(message.content)) for (const part of message.content){
            const filePart = convertImagePartToFilePart(part);
            if (filePart.type === "file") downloadableFiles.push(filePart);
        }
        if (message.role === "tool") for (const part of message.content){
            if (part.type !== "tool-result") continue;
            if (part.output.type !== "content") continue;
            for (const contentPart of part.output.value){
                const filePart = getDownloadableFilePart(contentPart);
                if (filePart != null) downloadableFiles.push(filePart);
            }
        }
        if (message.role === "assistant" && Array.isArray(message.content)) for (const part of message.content){
            if (part.type !== "tool-result") continue;
            if (part.output.type !== "content") continue;
            for (const contentPart of part.output.value){
                const filePart = getDownloadableFilePart(contentPart);
                if (filePart != null) downloadableFiles.push(filePart);
            }
        }
    }
    const plannedDownloads = downloadableFiles.map((part)=>{
        const mediaType = part.mediaType;
        const { data } = convertToLanguageModelV4FilePart(part.data);
        return {
            mediaType,
            data
        };
    }).filter((part)=>part.data.type === "url").map((part)=>({
            url: part.data.url,
            abortSignal,
            isUrlSupportedByModel: part.mediaType != null && (0, __TURBOPACK__imported__module__122199__1["Td"])({
                url: part.data.url.toString(),
                mediaType: part.mediaType,
                supportedUrls
            })
        }));
    const downloadedFiles = await download(plannedDownloads);
    return Object.fromEntries(downloadedFiles.map((file, index)=>file == null ? null : [
            plannedDownloads[index].url.toString(),
            {
                data: file.data,
                mediaType: file.mediaType
            }
        ]).filter((file)=>file != null));
}
/**
* Resolves the tool result content parts that point at a remote file to the
* tagged file shape, including the deprecated `file-url` and `image-url`
* types, so that they are downloaded and inlined exactly like their `file`
* replacement. Returns `undefined` for content that is already inline or
* provider-referenced.
*/ function getDownloadableFilePart(contentPart) {
    switch(contentPart.type){
        case "file":
            return contentPart;
        case "file-url":
            return {
                type: "file",
                data: {
                    type: "url",
                    url: new URL(contentPart.url)
                },
                mediaType: contentPart.mediaType ?? getMediaTypeFromUrl(contentPart.url),
                providerOptions: contentPart.providerOptions
            };
        case "image-url":
            return {
                type: "file",
                data: {
                    type: "url",
                    url: new URL(contentPart.url)
                },
                mediaType: "image",
                providerOptions: contentPart.providerOptions
            };
        default:
            return;
    }
}
/**
* Resolves file data and media type for a remote tool result content part: the downloaded
* bytes when the asset was fetched, otherwise the URL reference. `originalUrl`
* is preserved when the URL string does not round-trip through `URL`.
*/ function resolveDownloadedFile({ url, originalUrl, downloadedAssets, mediaType }) {
    const convertedPart = convertPartToLanguageModelPart({
        type: "file",
        data: {
            type: "url",
            url,
            ...url.toString() !== originalUrl ? {
                originalUrl
            } : {}
        },
        mediaType
    }, downloadedAssets);
    return {
        data: convertedPart.data,
        mediaType: convertedPart.mediaType
    };
}
/**
* Convert part of a user message to a LanguageModelV4Part.
*
* @param part - The part to convert.
* @param downloadedAssets - A map of URLs to their downloaded data. Only
* available if the model does not support URLs, null otherwise.
* @returns The converted part.
*/ function convertPartToLanguageModelPart(part, downloadedAssets) {
    if (part.type === "text") return {
        type: "text",
        text: part.text,
        providerOptions: part.providerOptions
    };
    const { data: normalizedData, mediaType: dataUrlMediaType } = convertToLanguageModelV4FilePart(part.data);
    let mediaType = dataUrlMediaType ?? part.mediaType;
    let data = normalizedData;
    if (data.type === "url") {
        const downloadedFile = downloadedAssets[data.url.toString()];
        if (downloadedFile) {
            data = {
                type: "data",
                data: downloadedFile.data
            };
            if (downloadedFile.mediaType != null && (mediaType == null || !(0, __TURBOPACK__imported__module__122199__1["Vx"])(mediaType))) mediaType = downloadedFile.mediaType;
        }
    }
    if (data.type === "data" && (data.data instanceof Uint8Array || typeof data.data === "string")) {
        const imageMediaType = (0, __TURBOPACK__imported__module__122199__1["rQ"])({
            data: data.data,
            topLevelType: "image"
        });
        if (imageMediaType != null) mediaType = imageMediaType;
    }
    if (mediaType == null) throw new Error(`Media type is missing for file part`);
    return {
        type: "file",
        mediaType,
        filename: part.filename,
        data,
        providerOptions: part.providerOptions
    };
}
function mapToolResultOutput({ output, provider, warnings = [], downloadedAssets }) {
    if (output.type !== "content") return output;
    return {
        type: "content",
        value: output.value.map((item)=>{
            switch(item.type){
                case "file":
                    {
                        const convertedPart = convertPartToLanguageModelPart(item, downloadedAssets);
                        if (convertedPart.type !== "file") throw new Error("Expected tool result file content to convert to file.");
                        return convertedPart;
                    }
                case "file-data":
                    warnings.push({
                        type: "deprecated",
                        setting: "\"tool-result\" content of type \"file-data\"",
                        message: `The "file-data" type for tool result content is deprecated. Use the "file" type with mediaType and { type: 'data', data } instead.`
                    });
                    return {
                        type: "file",
                        data: {
                            type: "data",
                            data: item.data
                        },
                        filename: item.filename,
                        mediaType: item.mediaType,
                        providerOptions: item.providerOptions
                    };
                case "file-url":
                    {
                        const mediaType = item.mediaType ?? getMediaTypeFromUrl(item.url);
                        const url = new URL(item.url);
                        let message = `The "file-url" type for tool result content is deprecated. Use the "file" type with mediaType and { type: 'url', url } instead.`;
                        if (!item.mediaType) message = `A "file-url" tool result content part is missing a "mediaType". ${mediaType === "application/octet-stream" ? `Unable to infer media type from URL. Defaulting to 'application/octet-stream'.` : `Inferred media type '${mediaType}' from URL.`} ${message}`;
                        warnings.push({
                            type: "deprecated",
                            setting: "\"tool-result\" content of type \"file-url\"",
                            message
                        });
                        return {
                            type: "file",
                            ...resolveDownloadedFile({
                                url,
                                originalUrl: item.url,
                                downloadedAssets,
                                mediaType
                            }),
                            providerOptions: item.providerOptions
                        };
                    }
                case "file-id":
                    warnings.push({
                        type: "deprecated",
                        setting: "\"tool-result\" content of type \"file-id\"",
                        message: `The "file-id" type for tool result content is deprecated. Use the "file" type with mediaType and { type: 'reference', reference } instead.`
                    });
                    return {
                        type: "file",
                        data: {
                            type: "reference",
                            reference: convertFileIdToProviderReference({
                                fileId: item.fileId,
                                provider
                            })
                        },
                        mediaType: "application",
                        providerOptions: item.providerOptions
                    };
                case "file-reference":
                    warnings.push({
                        type: "deprecated",
                        setting: "\"tool-result\" content of type \"file-reference\"",
                        message: `The "file-reference" type for tool result content is deprecated. Use the "file" type with mediaType and { type: 'reference', reference } instead.`
                    });
                    return {
                        type: "file",
                        data: {
                            type: "reference",
                            reference: item.providerReference
                        },
                        mediaType: "application",
                        providerOptions: item.providerOptions
                    };
                case "image-data":
                    warnings.push({
                        type: "deprecated",
                        setting: "\"tool-result\" content of type \"image-data\"",
                        message: `The "image-data" type for tool result content is deprecated. Use the "file" type with mediaType and { type: 'data', data } instead.`
                    });
                    return {
                        type: "file",
                        data: {
                            type: "data",
                            data: item.data
                        },
                        mediaType: item.mediaType,
                        providerOptions: item.providerOptions
                    };
                case "image-url":
                    {
                        const url = new URL(item.url);
                        warnings.push({
                            type: "deprecated",
                            setting: "\"tool-result\" content of type \"image-url\"",
                            message: `The "image-url" type for tool result content is deprecated. Use the "file" type with mediaType 'image' (or a specific image/* subtype) and { type: 'url', url } instead.`
                        });
                        return {
                            type: "file",
                            ...resolveDownloadedFile({
                                url,
                                originalUrl: item.url,
                                downloadedAssets,
                                mediaType: "image"
                            }),
                            providerOptions: item.providerOptions
                        };
                    }
                case "image-file-id":
                    warnings.push({
                        type: "deprecated",
                        setting: "\"tool-result\" content of type \"image-file-id\"",
                        message: `The "image-file-id" type for tool result content is deprecated. Use the "file" type with mediaType and { type: 'reference', reference } instead.`
                    });
                    return {
                        type: "file",
                        data: {
                            type: "reference",
                            reference: convertFileIdToProviderReference({
                                fileId: item.fileId,
                                provider
                            })
                        },
                        mediaType: "image",
                        providerOptions: item.providerOptions
                    };
                case "image-file-reference":
                    warnings.push({
                        type: "deprecated",
                        setting: "\"tool-result\" content of type \"image-file-reference\"",
                        message: `The "image-file-reference" type for tool result content is deprecated. Use the "file" type with mediaType and { type: 'reference', reference } instead.`
                    });
                    return {
                        type: "file",
                        data: {
                            type: "reference",
                            reference: item.providerReference
                        },
                        mediaType: "image",
                        providerOptions: item.providerOptions
                    };
                default:
                    return item;
            }
        })
    };
}
function convertFileIdToProviderReference({ fileId, provider }) {
    if (typeof fileId === "object") return fileId;
    if (provider == null) throw new Error("Cannot convert string fileId to provider reference without a provider ID. Use a Record<string, string> fileId or switch to the file-reference type.");
    return {
        [provider]: fileId
    };
}
const URL_EXTENSION_TO_MEDIA_TYPE = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",
    avif: "image/avif",
    heic: "image/heic",
    bmp: "image/bmp",
    tiff: "image/tiff",
    tif: "image/tiff",
    pdf: "application/pdf",
    mp4: "video/mp4",
    webm: "video/webm",
    mp3: "audio/mpeg",
    wav: "audio/wav",
    ogg: "audio/ogg"
};
function getMediaTypeFromUrl(url, fallbackMediaType = "application/octet-stream") {
    try {
        const fileExtension = new URL(url).pathname.split(".").pop()?.toLowerCase();
        if (fileExtension && Object.hasOwn(URL_EXTENSION_TO_MEDIA_TYPE, fileExtension)) return URL_EXTENSION_TO_MEDIA_TYPE[fileExtension];
    } catch  {}
    return fallbackMediaType;
}
//#endregion
//#region src/prompt/create-tool-model-output.ts
async function createToolModelOutput({ toolCallId, input, output, tool, errorMode }) {
    if (errorMode === "text") return {
        type: "error-text",
        value: (0, __TURBOPACK__imported__module__721833__1["Z"])(output)
    };
    else if (errorMode === "json") return {
        type: "error-json",
        value: toJSONValue(output)
    };
    if (tool?.toModelOutput) return await tool.toModelOutput({
        toolCallId,
        input,
        output
    });
    return typeof output === "string" ? {
        type: "text",
        value: output
    } : {
        type: "json",
        value: toJSONValue(output)
    };
}
/**
* Normalizes an in-process tool output to a plain JSON value
* (applies `toJSON`, converts `Date`, drops `undefined`, etc.)
* by round-tripping it through `JSON.stringify`.
*
* The parsed text is produced by `JSON.stringify` from a value that is
* already materialized in this process, so it is not untrusted input.
* `JSON.parse` is used deliberately instead of the secure parser from
* `@ai-sdk/provider-utils`: the secure parser rejects own `__proto__` and
* `constructor.prototype` keys, which are valid data in tool outputs
* (e.g. rows from an external API). `JSON.parse` defines `__proto__` as an
* own data property and never modifies the prototype chain, so preserving
* these keys here is safe. Do not reuse this pattern for text that comes
* from outside the process; use `parseJSON` / `safeParseJSON` instead.
*/ function toJSONValue(value) {
    if (value === void 0) return null;
    const serialized = JSON.stringify(value);
    return serialized === void 0 ? null : JSON.parse(serialized);
}
//#endregion
//#region src/prompt/prepare-language-model-call-options.ts
/**
* Validates model call options and returns a new object with normalized values.
*/ function prepareLanguageModelCallOptions({ maxOutputTokens, temperature, topP, topK, presencePenalty, frequencyPenalty, seed, stopSequences, reasoning }) {
    if (maxOutputTokens != null) {
        if (!Number.isInteger(maxOutputTokens)) throw new InvalidArgumentError({
            parameter: "maxOutputTokens",
            value: maxOutputTokens,
            message: "maxOutputTokens must be an integer"
        });
        if (maxOutputTokens < 1) throw new InvalidArgumentError({
            parameter: "maxOutputTokens",
            value: maxOutputTokens,
            message: "maxOutputTokens must be >= 1"
        });
    }
    if (seed != null) {
        if (!Number.isInteger(seed)) throw new InvalidArgumentError({
            parameter: "seed",
            value: seed,
            message: "seed must be an integer"
        });
    }
    return {
        maxOutputTokens,
        temperature,
        topP,
        topK,
        presencePenalty,
        frequencyPenalty,
        stopSequences,
        seed,
        reasoning
    };
}
//#endregion
//#region src/prompt/prepare-tool-choice.ts
function prepareToolChoice({ toolChoice }) {
    return toolChoice == null ? {
        type: "auto"
    } : typeof toolChoice === "string" ? {
        type: toolChoice
    } : {
        type: "tool",
        toolName: toolChoice.toolName
    };
}
//#endregion
//#region src/util/is-non-empty-object.ts
function isNonEmptyObject(object) {
    return object != null && Object.keys(object).length > 0;
}
//#endregion
//#region src/prompt/prepare-tools.ts
async function prepareTools({ tools, toolOrder, toolsContext = {}, experimental_sandbox: sandbox }) {
    if (!isNonEmptyObject(tools)) return;
    const languageModelTools = [];
    for (const [name, tool] of orderToolEntries({
        tools,
        toolOrder
    })){
        const toolType = tool.type;
        switch(toolType){
            case void 0:
            case "dynamic":
            case "function":
                {
                    const description = resolveToolDescription({
                        tool,
                        toolName: name,
                        toolsContext,
                        experimental_sandbox: sandbox
                    });
                    const providerOptions = tool.providerOptions;
                    const inputExamples = tool.inputExamples;
                    const strict = tool.strict;
                    languageModelTools.push({
                        type: "function",
                        name,
                        inputSchema: await (0, __TURBOPACK__imported__module__122199__1["lU"])(tool.inputSchema).jsonSchema,
                        ...description != null ? {
                            description
                        } : {},
                        ...inputExamples != null ? {
                            inputExamples
                        } : {},
                        ...providerOptions != null ? {
                            providerOptions
                        } : {},
                        ...strict != null ? {
                            strict
                        } : {}
                    });
                    break;
                }
            case "provider":
                languageModelTools.push({
                    type: "provider",
                    name,
                    id: tool.id,
                    args: tool.args
                });
                break;
            default:
                throw new Error(`Unsupported tool type: ${toolType}`);
        }
    }
    return languageModelTools;
}
function orderToolEntries({ tools, toolOrder }) {
    if (toolOrder == null) return Object.entries(tools);
    const toolEntries = Object.entries(tools);
    const orderedTools = toolEntries.filter(([name])=>toolOrder.includes(name)).sort(([nameA], [nameB])=>toolOrder.indexOf(nameA) - toolOrder.indexOf(nameB));
    const unorderedTools = toolEntries.filter(([name])=>!toolOrder.includes(name)).sort(([nameA], [nameB])=>nameA < nameB ? -1 : nameA > nameB ? 1 : 0);
    return [
        ...orderedTools,
        ...unorderedTools
    ];
}
function resolveToolDescription({ tool, toolName, toolsContext, experimental_sandbox: sandbox }) {
    return tool.description === void 0 ? void 0 : typeof tool.description === "string" ? tool.description : tool.description({
        context: toolsContext[toolName],
        experimental_sandbox: sandbox
    });
}
//#endregion
//#region src/prompt/standardize-prompt.ts
/**
* Converts a prompt input into a standardized prompt with model messages.
*
* @param prompt - The prompt definition to standardize.
* Set `allowSystemInMessages` to true to allow system messages in the
* `prompt` or `messages` fields. System messages in the `instructions`
* option are always allowed.
* @returns The standardized prompt.
* @throws {InvalidPromptError} When the prompt is invalid.
*/ async function standardizePrompt({ allowSystemInMessages = false, system, instructions = system, prompt, messages }) {
    messages = prompt == null ? messages : typeof prompt === "string" ? [
        {
            role: "user",
            content: prompt
        }
    ] : prompt;
    if (messages.length === 0) throw new __TURBOPACK__imported__module__721833__1["F"]({
        prompt,
        message: "messages must not be empty"
    });
    if (!allowSystemInMessages && messages.some((message)=>message.role === "system")) throw new __TURBOPACK__imported__module__721833__1["F"]({
        prompt,
        message: "System messages are not allowed in the prompt or messages fields. Use the instructions option instead."
    });
    return {
        messages,
        instructions
    };
}
//#endregion
//#region src/types/usage.ts
function asLanguageModelUsage(usage) {
    return {
        inputTokens: usage.inputTokens.total,
        inputTokenDetails: {
            noCacheTokens: usage.inputTokens.noCache,
            cacheReadTokens: usage.inputTokens.cacheRead,
            cacheWriteTokens: usage.inputTokens.cacheWrite
        },
        outputTokens: usage.outputTokens.total,
        outputTokenDetails: {
            textTokens: usage.outputTokens.text,
            reasoningTokens: usage.outputTokens.reasoning
        },
        totalTokens: addTokenCounts(usage.inputTokens.total, usage.outputTokens.total),
        raw: usage.raw
    };
}
function createNullLanguageModelUsage() {
    return {
        inputTokens: void 0,
        inputTokenDetails: {
            noCacheTokens: void 0,
            cacheReadTokens: void 0,
            cacheWriteTokens: void 0
        },
        outputTokens: void 0,
        outputTokenDetails: {
            textTokens: void 0,
            reasoningTokens: void 0
        },
        totalTokens: void 0,
        raw: void 0
    };
}
function addLanguageModelUsage(usage1, usage2) {
    const raw = isNullLanguageModelUsage(usage1) ? usage2.raw : isNullLanguageModelUsage(usage2) ? usage1.raw : void 0;
    return {
        inputTokens: addTokenCounts(usage1.inputTokens, usage2.inputTokens),
        inputTokenDetails: {
            noCacheTokens: addTokenCounts(usage1.inputTokenDetails?.noCacheTokens, usage2.inputTokenDetails?.noCacheTokens),
            cacheReadTokens: addTokenCounts(usage1.inputTokenDetails?.cacheReadTokens, usage2.inputTokenDetails?.cacheReadTokens),
            cacheWriteTokens: addTokenCounts(usage1.inputTokenDetails?.cacheWriteTokens, usage2.inputTokenDetails?.cacheWriteTokens)
        },
        outputTokens: addTokenCounts(usage1.outputTokens, usage2.outputTokens),
        outputTokenDetails: {
            textTokens: addTokenCounts(usage1.outputTokenDetails?.textTokens, usage2.outputTokenDetails?.textTokens),
            reasoningTokens: addTokenCounts(usage1.outputTokenDetails?.reasoningTokens, usage2.outputTokenDetails?.reasoningTokens)
        },
        totalTokens: addTokenCounts(usage1.totalTokens, usage2.totalTokens),
        ...raw == null ? {} : {
            raw
        }
    };
}
function isNullLanguageModelUsage(usage) {
    return usage.inputTokens == null && usage.inputTokenDetails?.noCacheTokens == null && usage.inputTokenDetails?.cacheReadTokens == null && usage.inputTokenDetails?.cacheWriteTokens == null && usage.outputTokens == null && usage.outputTokenDetails?.textTokens == null && usage.outputTokenDetails?.reasoningTokens == null && usage.totalTokens == null && usage.raw == null;
}
function addTokenCounts(tokenCount1, tokenCount2) {
    return tokenCount1 == null && tokenCount2 == null ? void 0 : (tokenCount1 ?? 0) + (tokenCount2 ?? 0);
}
function addImageModelUsage(usage1, usage2) {
    return {
        inputTokens: addTokenCounts(usage1.inputTokens, usage2.inputTokens),
        outputTokens: addTokenCounts(usage1.outputTokens, usage2.outputTokens),
        totalTokens: addTokenCounts(usage1.totalTokens, usage2.totalTokens)
    };
}
//#endregion
//#region src/util/get-own.ts
/**
* Reads a property by an untrusted key, ignoring inherited prototype members.
*
* Tool sets, tool contexts, and similar lookup objects are indexed by names
* that can come from model output or client-supplied message history. Plain
* bracket access (`obj[name]`) resolves names such as `constructor`,
* `toString`, or `__proto__` to values on `Object.prototype`, which would slip
* past the `== null` / `!value` guards that treat an unknown name as "not
* present". This helper returns `undefined` unless `key` is an own property.
*/ function getOwn(obj, key) {
    return obj != null && Object.hasOwn(obj, key) ? obj[key] : void 0;
}
//#endregion
//#region src/util/merge-abort-signals.ts
/**
* Merges multiple abort sources into a single `AbortSignal`.
* The returned signal will abort when any input signal aborts or when any
* numeric timeout elapses, using the reason from the first source to abort.
*
* @param signals - Abort signals or timeout durations in milliseconds.
* `null` and `undefined` values are ignored.
* @returns An `AbortSignal` that aborts when any valid source aborts,
* or `undefined` if no valid sources are provided.
*/ function mergeAbortSignals(...signals) {
    const validSignals = (0, __TURBOPACK__imported__module__122199__1["ob"])(...signals).map((signal)=>typeof signal === "number" ? AbortSignal.timeout(signal) : signal);
    return validSignals.length === 0 ? void 0 : validSignals.length === 1 ? validSignals[0] : AbortSignal.any(validSignals);
}
//#endregion
//#region src/util/retry-with-exponential-backoff.ts
function getRetryDelayInMs({ error, responseHeaders, exponentialBackoffDelay }) {
    const headers = __TURBOPACK__imported__module__721833__1["k"].isInstance(error) ? error.responseHeaders ?? responseHeaders : GatewayError.isInstance(error) && __TURBOPACK__imported__module__721833__1["k"].isInstance(error.cause) ? error.cause.responseHeaders ?? responseHeaders : responseHeaders;
    if (!headers) return exponentialBackoffDelay;
    const normalizedHeaders = Object.fromEntries(Object.entries(headers).map(([key, value])=>[
            key.toLowerCase(),
            value
        ]));
    let ms;
    const retryAfterMs = normalizedHeaders["retry-after-ms"];
    if (retryAfterMs) {
        const timeoutMs = parseFloat(retryAfterMs);
        if (!Number.isNaN(timeoutMs)) ms = timeoutMs;
    }
    const retryAfter = normalizedHeaders["retry-after"];
    if (retryAfter && ms === void 0) {
        const timeoutSeconds = parseFloat(retryAfter);
        if (!Number.isNaN(timeoutSeconds)) ms = timeoutSeconds * 1e3;
        else ms = Date.parse(retryAfter) - Date.now();
    }
    if (ms != null && !Number.isNaN(ms) && 0 <= ms && (ms < 6e4 || ms < exponentialBackoffDelay)) return ms;
    return exponentialBackoffDelay;
}
/**
* The `retryWithExponentialBackoffRespectingRetryHeaders` strategy retries a failed API call with an exponential backoff,
* while respecting rate limit headers (retry-after-ms and retry-after) if they are provided and reasonable (0-60 seconds).
* You can configure the maximum number of retries, the initial delay, and the backoff factor.
*/ const retryWithExponentialBackoffRespectingRetryHeaders = ({ maxRetries = 2, initialDelayInMs = 2e3, backoffFactor = 2, abortSignal, additionalRetryableError } = {})=>(0, __TURBOPACK__imported__module__122199__1["kE"])({
        maxRetries,
        initialDelayInMs,
        backoffFactor,
        abortSignal,
        shouldRetry: async (error)=>error instanceof Error && (__TURBOPACK__imported__module__721833__1["k"].isInstance(error) && error.isRetryable === true || GatewayError.isInstance(error) && error.isRetryable === true) || additionalRetryableError != null && await additionalRetryableError(error),
        getDelayInMs: ({ error, exponentialBackoffDelay })=>getRetryDelayInMs({
                error,
                exponentialBackoffDelay
            }),
        createRetryError: ({ message, reason, errors })=>new RetryError({
                message,
                reason,
                errors
            })
    });
//#endregion
//#region src/util/prepare-retries.ts
/**
* Validate and prepare retries.
*/ function prepareRetries({ maxRetries, abortSignal, additionalRetryableError, parameter = "maxRetries", defaultMaxRetries = 2 }) {
    if (maxRetries != null) {
        if (!Number.isInteger(maxRetries)) throw new InvalidArgumentError({
            parameter,
            value: maxRetries,
            message: `${parameter} must be an integer`
        });
        if (maxRetries < 0) throw new InvalidArgumentError({
            parameter,
            value: maxRetries,
            message: `${parameter} must be >= 0`
        });
    }
    const maxRetriesResult = maxRetries ?? defaultMaxRetries;
    return {
        maxRetries: maxRetriesResult,
        retry: retryWithExponentialBackoffRespectingRetryHeaders({
            maxRetries: maxRetriesResult,
            abortSignal,
            additionalRetryableError
        })
    };
}
//#endregion
//#region src/util/set-abort-timeout.ts
/**
* Schedules a timeout that aborts the given controller with a `TimeoutError`
* `DOMException`, matching the reason produced by `AbortSignal.timeout(ms)`.
*
* @param abortController - The controller to abort when the timeout elapses.
* If undefined, no timeout is scheduled.
* @param label - Human-readable label included in the error message
* (e.g. "Step", "Chunk").
* @param timeoutMs - Duration in milliseconds before the controller is aborted.
* If undefined, no timeout is scheduled.
* @returns The timeout id (suitable for passing to `clearTimeout`), or
* `undefined` if no timeout was scheduled.
*/ function setAbortTimeout({ abortController, label, timeoutMs }) {
    if (abortController == null || timeoutMs == null) return;
    return setTimeout(()=>abortController.abort(new DOMException(`${label} timeout of ${timeoutMs}ms exceeded`, "TimeoutError")), timeoutMs);
}
//#endregion
//#region src/generate-text/calculate-tokens-per-second.ts
/**
* Calculates a token rate in tokens per second.
*
* Returns 0 when the token count is unknown, the duration is unknown or 0, or
* the computed rate cannot be represented as a finite JSON-safe number.
*/ function calculateTokensPerSecond({ tokens, durationMs }) {
    const tokenRate = 1e3 * (tokens ?? 0) / (durationMs ?? 0);
    return Number.isFinite(tokenRate) ? tokenRate : 0;
}
//#endregion
//#region src/generate-text/collect-tool-approvals.ts
/**
* If the last message is a tool message, this function collects all tool approvals
* from that message.
*/ function collectToolApprovals({ messages }) {
    const lastMessage = messages.at(-1);
    if (lastMessage?.role != "tool") return {
        approvedToolApprovals: [],
        deniedToolApprovals: []
    };
    const toolCallsByToolCallId = Object.create(null);
    const toolCallOrder = Object.create(null);
    let nextToolCallIndex = 0;
    for (const message of messages)if (message.role === "assistant" && typeof message.content !== "string") {
        const content = message.content;
        for (const part of content)if (part.type === "tool-call") {
            toolCallsByToolCallId[part.toolCallId] = part;
            toolCallOrder[part.toolCallId] = nextToolCallIndex++;
        }
    }
    const toolApprovalRequestsByApprovalId = Object.create(null);
    for (const message of messages)if (message.role === "assistant" && typeof message.content !== "string") {
        const content = message.content;
        for (const part of content)if (part.type === "tool-approval-request") toolApprovalRequestsByApprovalId[part.approvalId] = part;
    }
    const toolResults = Object.create(null);
    for (const part of lastMessage.content)if (part.type === "tool-result") toolResults[part.toolCallId] = part;
    const approvedToolApprovals = [];
    const deniedToolApprovals = [];
    const collectedToolCallIds = /* @__PURE__ */ new Set();
    const approvalResponses = lastMessage.content.filter((part)=>part.type === "tool-approval-response");
    for (const approvalResponse of approvalResponses){
        const approvalRequest = toolApprovalRequestsByApprovalId[approvalResponse.approvalId];
        if (approvalRequest == null) throw new InvalidToolApprovalError({
            approvalId: approvalResponse.approvalId
        });
        const existingToolResult = toolResults[approvalRequest.toolCallId];
        if (existingToolResult != null && (approvalResponse.approved || existingToolResult.output.type !== "execution-denied")) continue;
        const toolCall = toolCallsByToolCallId[approvalRequest.toolCallId];
        if (toolCall == null) throw new ToolCallNotFoundForApprovalError({
            toolCallId: approvalRequest.toolCallId,
            approvalId: approvalRequest.approvalId
        });
        if (collectedToolCallIds.has(toolCall.toolCallId)) continue;
        collectedToolCallIds.add(toolCall.toolCallId);
        const approval = {
            approvalRequest,
            approvalResponse,
            toolCall,
            ...existingToolResult != null ? {
                existingToolResult
            } : {}
        };
        if (approvalResponse.approved) approvedToolApprovals.push(approval);
        else deniedToolApprovals.push(approval);
    }
    approvedToolApprovals.sort((a, b)=>toolCallOrder[a.toolCall.toolCallId] - toolCallOrder[b.toolCall.toolCallId]);
    return {
        approvedToolApprovals,
        deniedToolApprovals
    };
}
//#endregion
//#region src/generate-text/generated-file.ts
var DefaultGeneratedFile = class {
    constructor({ data, mediaType, providerMetadata }){
        this.base64Data = typeof data === "string" ? data : void 0;
        this.uint8ArrayData = typeof data === "string" ? void 0 : convertDataContentToUint8Array(data);
        this.mediaType = mediaType;
        this.providerMetadata = providerMetadata;
    }
    get base64() {
        if (this.base64Data == null) this.base64Data = (0, __TURBOPACK__imported__module__122199__1["t7"])(this.uint8ArrayData);
        return this.base64Data;
    }
    get uint8Array() {
        if (this.uint8ArrayData == null) this.uint8ArrayData = (0, __TURBOPACK__imported__module__122199__1["d_"])(this.base64Data);
        return this.uint8ArrayData;
    }
};
var DefaultGeneratedFileWithType = class extends DefaultGeneratedFile {
    constructor(..._args){
        super(..._args);
        this.type = "file";
    }
};
//#endregion
//#region src/generate-text/resolve-generated-file-data.ts
async function resolveGeneratedFileData({ data, download: download$1, abortSignal, cache }) {
    if (data.type === "data") return data.data;
    const cachedData = cache?.get(data);
    if (cachedData != null) return cachedData;
    const downloadedData = download$1 == null ? (await download({
        url: data.url,
        abortSignal
    })).data : await downloadGeneratedFile({
        url: data.url,
        download: download$1,
        abortSignal
    });
    cache?.set(data, downloadedData);
    return downloadedData;
}
async function downloadGeneratedFile({ url, download, abortSignal }) {
    const [result] = await download([
        {
            url,
            isUrlSupportedByModel: false,
            abortSignal
        }
    ]);
    if (result == null) throw new __TURBOPACK__imported__module__122199__1["jK"]({
        url: url.toString(),
        message: `Generated file URL ${url} must be downloaded, but the download function returned null`
    });
    return result.data;
}
//#endregion
//#region src/generate-text/convert-language-model-content.ts
async function convertLanguageModelContent({ content, toolCalls, toolOutputs, toolApprovalRequests, toolApprovalResponses, tools, download, abortSignal, generatedFileDataCache }) {
    const contentParts = [];
    const toolOutputsWithApprovalResponses = [];
    const toolOutputsWithoutApprovalResponses = [];
    const toolCallIdsWithApprovalResponses = new Set(toolApprovalResponses.map((toolApprovalResponse)=>toolApprovalResponse.toolCall.toolCallId));
    for (const part of content)switch(part.type){
        case "text":
        case "reasoning":
        case "custom":
        case "source":
            contentParts.push(part);
            break;
        case "file":
        case "reasoning-file":
            contentParts.push({
                type: part.type,
                file: new DefaultGeneratedFile({
                    data: await resolveGeneratedFileData({
                        data: part.data,
                        download,
                        abortSignal,
                        cache: generatedFileDataCache
                    }),
                    mediaType: part.mediaType
                }),
                ...part.providerMetadata != null ? {
                    providerMetadata: part.providerMetadata
                } : {}
            });
            break;
        case "tool-call":
            {
                const toolCall = toolCalls.find((toolCall)=>toolCall.toolCallId === part.toolCallId);
                if (toolCall == null) throw new Error(`Tool call ${part.toolCallId} not found.`);
                contentParts.push(toolCall);
                break;
            }
        case "tool-result":
            {
                const toolCall = toolCalls.find((toolCall)=>toolCall.toolCallId === part.toolCallId);
                if (toolCall == null) {
                    const tool = getOwn(tools, part.toolName);
                    if (!(tool?.type === "provider" && tool.supportsDeferredResults)) throw new Error(`Tool call ${part.toolCallId} not found.`);
                    if (part.isError) contentParts.push({
                        type: "tool-error",
                        toolCallId: part.toolCallId,
                        toolName: part.toolName,
                        input: void 0,
                        error: part.result,
                        providerExecuted: true,
                        dynamic: part.dynamic,
                        ...part.providerMetadata != null ? {
                            providerMetadata: part.providerMetadata
                        } : {},
                        ...tool?.metadata != null ? {
                            toolMetadata: tool.metadata
                        } : {}
                    });
                    else contentParts.push({
                        type: "tool-result",
                        toolCallId: part.toolCallId,
                        toolName: part.toolName,
                        input: void 0,
                        output: part.result,
                        providerExecuted: true,
                        dynamic: part.dynamic,
                        ...part.providerMetadata != null ? {
                            providerMetadata: part.providerMetadata
                        } : {},
                        ...tool?.metadata != null ? {
                            toolMetadata: tool.metadata
                        } : {}
                    });
                    break;
                }
                if (part.isError) contentParts.push({
                    type: "tool-error",
                    toolCallId: part.toolCallId,
                    toolName: part.toolName,
                    input: toolCall.input,
                    error: part.result,
                    providerExecuted: true,
                    dynamic: toolCall.dynamic,
                    ...part.providerMetadata != null ? {
                        providerMetadata: part.providerMetadata
                    } : {},
                    ...toolCall.toolMetadata != null ? {
                        toolMetadata: toolCall.toolMetadata
                    } : {}
                });
                else contentParts.push({
                    type: "tool-result",
                    toolCallId: part.toolCallId,
                    toolName: part.toolName,
                    input: toolCall.input,
                    output: part.result,
                    providerExecuted: true,
                    dynamic: toolCall.dynamic,
                    ...part.providerMetadata != null ? {
                        providerMetadata: part.providerMetadata
                    } : {},
                    ...toolCall.toolMetadata != null ? {
                        toolMetadata: toolCall.toolMetadata
                    } : {}
                });
                break;
            }
        case "tool-approval-request":
            {
                const toolCall = toolCalls.find((toolCall)=>toolCall.toolCallId === part.toolCallId);
                if (toolCall == null) throw new ToolCallNotFoundForApprovalError({
                    toolCallId: part.toolCallId,
                    approvalId: part.approvalId
                });
                contentParts.push({
                    type: "tool-approval-request",
                    approvalId: part.approvalId,
                    toolCall
                });
                break;
            }
    }
    for (const toolOutput of toolOutputs)if (toolCallIdsWithApprovalResponses.has(toolOutput.toolCallId)) toolOutputsWithApprovalResponses.push(toolOutput);
    else toolOutputsWithoutApprovalResponses.push(toolOutput);
    return [
        ...contentParts,
        ...toolOutputsWithoutApprovalResponses,
        ...toolApprovalRequests,
        ...toolApprovalResponses,
        ...toolOutputsWithApprovalResponses
    ];
}
function resolveToolCallerConfiguration({ tools, toolCallers }) {
    if (tools == null || toolCallers == null) return;
    const resolved = {};
    for (const [toolName, callers] of Object.entries(toolCallers)){
        if (!Object.prototype.hasOwnProperty.call(tools, toolName)) throw new InvalidArgumentError({
            parameter: "experimental_toolCallers",
            value: toolCallers,
            message: `unknown tool "${toolName}".`
        });
        if (callers != null) resolved[toolName] = callers;
    }
    return resolved;
}
function prepareToolsForToolCallers({ tools, toolCallers }) {
    if (tools == null || toolCallers == null) return {
        executionTools: tools,
        modelTools: tools,
        toolCallerMessages: []
    };
    const executionTools = {
        ...tools
    };
    const modelTools = {
        ...tools
    };
    const localToolsByCaller = /* @__PURE__ */ new Map();
    const toolCallerMessages = [];
    for (const [toolName, callerNames] of Object.entries(toolCallers)){
        const tool = executionTools[toolName];
        if (tool == null) continue;
        let availableDirectly = false;
        let availableToProvider = false;
        let preparedTool = tool;
        for (const callerName of callerNames){
            if (callerName === "AI_SDK_DIRECT_TOOL_CALL") {
                availableDirectly = true;
                continue;
            }
            const caller = (0, __TURBOPACK__imported__module__122199__1["Op"])(executionTools[callerName]);
            if (caller == null) continue;
            if (caller.type === "provider") {
                availableToProvider = true;
                preparedTool = {
                    ...preparedTool,
                    providerOptions: caller.prepareProviderOptions(preparedTool.providerOptions)
                };
            } else {
                const localTools = localToolsByCaller.get(callerName) ?? {};
                localTools[toolName] = preparedTool;
                localToolsByCaller.set(callerName, localTools);
            }
        }
        executionTools[toolName] = preparedTool;
        if (availableDirectly || availableToProvider) modelTools[toolName] = preparedTool;
        else delete modelTools[toolName];
    }
    for (const [callerName, callerTool] of Object.entries(executionTools)){
        const caller = (0, __TURBOPACK__imported__module__122199__1["Op"])(callerTool);
        if (caller?.type !== "local") continue;
        const callerTools = localToolsByCaller.get(callerName) ?? {};
        const boundCaller = caller.bind(callerTools);
        executionTools[callerName] = boundCaller;
        if (Object.prototype.hasOwnProperty.call(modelTools, callerName)) {
            if (caller.prepareModelMessage == null) modelTools[callerName] = boundCaller;
            else {
                const content = caller.prepareModelMessage(callerTools);
                if (content != null) toolCallerMessages.push({
                    role: "user",
                    content
                });
            }
        }
    }
    return {
        executionTools,
        modelTools,
        toolCallerMessages
    };
}
function appendToolCallerMessages({ messages, toolCallerMessages }) {
    if (toolCallerMessages.length === 0) return messages;
    const latestUserText = messages.findLast((message)=>message.role === "user" && typeof message.content === "string")?.content;
    const existingUserText = new Set(latestUserText == null ? [] : [
        latestUserText
    ]);
    const additions = toolCallerMessages.filter((message)=>{
        if (typeof message.content !== "string" || existingUserText.has(message.content)) return false;
        existingUserText.add(message.content);
        return true;
    });
    return additions.length === 0 ? messages : [
        ...messages,
        ...additions
    ];
}
//#endregion
//#region src/tool-search/tool-search.ts
const toolSearchSymbol = Symbol.for("vercel.ai.toolSearch");
const toolSearchFunctionSymbol = Symbol.for("vercel.ai.toolSearch.search");
const toolSearchMaxResultsSymbol = Symbol.for("vercel.ai.toolSearch.maxResults");
/**
* Search deferred tools by name and description. The surrounding generation
* binds the search registry and makes matches available on the next step.
* Use directly or through code mode with `toolDiscovery: 'conversation'`.
*/ function toolSearch({ search, maxResults = 5 } = {}) {
    if (!Number.isSafeInteger(maxResults) || maxResults < 1) throw new InvalidArgumentError({
        parameter: "maxResults",
        value: maxResults,
        message: "maxResults must be a positive safe integer."
    });
    return Object.assign((0, __TURBOPACK__imported__module__122199__1["ka"])({
        description: `${search == null ? "Search for tools by keywords in their names and descriptions." : "Search for tools matching a query."} Returns up to ${maxResults === 5 ? "five" : maxResults} matching tools. Matches become available on the next model step, after this execution finishes. Wait for their tool definitions before calling the discovered tools. If no tools match, try different keywords.`,
        inputSchema: (0, __TURBOPACK__imported__module__122199__1["Np"])({
            type: "object",
            properties: {
                query: {
                    type: "string",
                    minLength: 1
                }
            },
            required: [
                "query"
            ],
            additionalProperties: false
        }),
        outputSchema: (0, __TURBOPACK__imported__module__122199__1["Np"])({
            type: "object",
            properties: {
                tools: {
                    type: "array",
                    items: {
                        type: "object",
                        properties: {
                            name: {
                                type: "string"
                            },
                            description: {
                                type: "string"
                            }
                        },
                        required: [
                            "name"
                        ],
                        additionalProperties: false
                    }
                }
            },
            required: [
                "tools"
            ],
            additionalProperties: false
        }),
        execute: ()=>{
            throw new Error("toolSearch must be bound by an AI SDK generation.");
        }
    }), {
        type: "function",
        [toolSearchSymbol]: true,
        [toolSearchFunctionSymbol]: search,
        [toolSearchMaxResultsSymbol]: maxResults
    });
}
function getToolSearchMaxResults(tool) {
    return tool[toolSearchMaxResultsSymbol] ?? 5;
}
function getToolSearchFunction(tool) {
    return tool[toolSearchFunctionSymbol];
}
function isToolSearch(tool) {
    return tool[toolSearchSymbol] === true;
}
//#endregion
//#region src/tool-search/prepare-tool-search.ts
/** Create discovery state for one generation, never for a shared tool instance. */ function createToolSearchState({ tools, toolCallers }) {
    const searchTools = Object.entries(tools ?? {}).filter(([, tool])=>tool.deferLoading || isToolSearch(tool));
    if (searchTools.length === 0) return (activeTools)=>activeTools;
    const discovered = /* @__PURE__ */ new Set();
    const getCallers = (name)=>getOwn(toolCallers, name) ?? [
            "AI_SDK_DIRECT_TOOL_CALL"
        ];
    for (const [name, tool] of searchTools)if (getCallers(name).some((name)=>{
        if (name === "AI_SDK_DIRECT_TOOL_CALL") return false;
        const caller = (0, __TURBOPACK__imported__module__122199__1["Op"])(tools?.[name]);
        return caller?.type !== "local" || caller.prepareModelMessage == null;
    }) || isToolSearch(tool) && tool.deferLoading) throw new InvalidArgumentError({
        parameter: "tools",
        value: name,
        message: `tool "${name}" must be callable directly or through code mode with toolDiscovery: 'conversation'. The search tool itself must not defer loading.`
    });
    return (activeTools, { toolsContext = {}, experimental_sandbox } = {})=>{
        if (activeTools == null) return;
        const entries = Object.entries(activeTools);
        return Object.fromEntries(entries.filter(([name, tool])=>!tool.deferLoading || discovered.has(name)).map(([searchName, tool])=>{
            if (!isToolSearch(tool)) return [
                searchName,
                tool
            ];
            const callers = getCallers(searchName).filter((name)=>name === "AI_SDK_DIRECT_TOOL_CALL" || Object.hasOwn(activeTools, name));
            const candidates = entries.filter(([name, candidate])=>candidate.deferLoading && !isToolSearch(candidate) && callers.some((caller)=>getCallers(name).includes(caller)));
            return [
                searchName,
                {
                    ...tool,
                    execute: async ({ query })=>{
                        const availableTools = candidates.map(([name, candidate])=>{
                            const description = resolveToolDescription({
                                tool: candidate,
                                toolName: name,
                                toolsContext,
                                experimental_sandbox
                            });
                            return {
                                name,
                                ...description == null ? {} : {
                                    description
                                }
                            };
                        });
                        const toolsByName = new Map(availableTools.map((tool)=>[
                                tool.name,
                                tool
                            ]));
                        const customSearch = getToolSearchFunction(tool);
                        const terms = [
                            ...new Set(tokenize(query))
                        ];
                        const rankedNames = customSearch ? await customSearch({
                            query,
                            tools: availableTools.map((tool)=>({
                                    ...tool
                                }))
                        }) : availableTools.map(({ name, description })=>{
                            const nameTerms = tokenize(name);
                            const descriptionTerms = tokenize(description ?? "");
                            return {
                                name,
                                score: terms.reduce((score, term)=>score + (nameTerms.includes(term) ? 2 : 0) + (descriptionTerms.includes(term) ? 1 : 0), 0)
                            };
                        }).filter((match)=>match.score > 0).sort((a, b)=>b.score - a.score).map((match)=>match.name);
                        const matches = [
                            ...new Set(rankedNames)
                        ].flatMap((name)=>{
                            const match = toolsByName.get(name);
                            return match == null ? [] : [
                                match
                            ];
                        }).slice(0, getToolSearchMaxResults(tool));
                        for (const { name } of matches)discovered.add(name);
                        return {
                            tools: matches
                        };
                    }
                }
            ];
        }));
    };
}
function tokenize(text) {
    return text.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}
//#endregion
//#region src/generate-text/validate-tool-context.ts
/**
* Validates a tool context value against the tool's optional context schema.
*
* When no context schema is defined, the original context value is returned as-is.
* Otherwise, the context is validated and normalized through the schema before
* being passed into tool execution and approval hooks.
*
* @throws {TypeValidationError} When the provided tool context does not match
* the tool's declared `contextSchema`.
*/ async function validateToolContext({ toolName, context, contextSchema }) {
    if (contextSchema == null) return context;
    return await (0, __TURBOPACK__imported__module__122199__1["H5"])({
        value: context,
        schema: contextSchema,
        context: {
            field: "tool context",
            entityName: toolName
        }
    });
}
//#endregion
//#region src/generate-text/reasoning-output.ts
function unwrapReasoningFileData(data) {
    if (typeof data === "object" && data !== null && "type" in data) return data.type === "data" ? data.data : data.url;
    return data;
}
function convertFromReasoningOutputs(parts) {
    return parts.map((part)=>{
        if (part.type === "reasoning") return {
            type: "reasoning",
            text: part.text,
            ...part.providerMetadata != null ? {
                providerOptions: part.providerMetadata
            } : {}
        };
        return {
            type: "reasoning-file",
            data: part.file.base64,
            mediaType: part.file.mediaType,
            ...part.providerMetadata != null ? {
                providerOptions: part.providerMetadata
            } : {}
        };
    });
}
function convertToReasoningOutputs(parts) {
    return parts.map((part)=>{
        if (part.type === "reasoning") return {
            type: "reasoning",
            text: part.text,
            ...part.providerOptions != null ? {
                providerMetadata: part.providerOptions
            } : {}
        };
        const rawData = unwrapReasoningFileData(part.data);
        return {
            type: "reasoning-file",
            file: new DefaultGeneratedFile({
                data: rawData instanceof ArrayBuffer ? new Uint8Array(rawData) : rawData instanceof URL ? rawData.toString() : rawData,
                mediaType: part.mediaType
            }),
            ...part.providerOptions != null ? {
                providerMetadata: part.providerOptions
            } : {}
        };
    });
}
//#endregion
//#region src/generate-text/default-generate-text-result.ts
var DefaultGenerateTextResult = class {
    constructor(options){
        this.initialResponseMessages = options.initialResponseMessages;
        this.steps = options.steps;
        this._output = options.output;
        this.totalUsage = options.totalUsage;
        this.stoppedBy = options.stoppedBy;
    }
    get finalStep() {
        return this.steps.at(-1);
    }
    get content() {
        return this.steps.flatMap((step)=>step.content);
    }
    get text() {
        return this.finalStep.text;
    }
    get files() {
        return this.steps.flatMap((step)=>step.files);
    }
    get reasoningText() {
        return this.finalStep.reasoningText;
    }
    get reasoning() {
        return convertToReasoningOutputs(this.finalStep.reasoning);
    }
    get toolCalls() {
        return this.steps.flatMap((step)=>step.toolCalls);
    }
    get staticToolCalls() {
        return this.steps.flatMap((step)=>step.staticToolCalls);
    }
    get dynamicToolCalls() {
        return this.steps.flatMap((step)=>step.dynamicToolCalls);
    }
    get toolResults() {
        return this.steps.flatMap((step)=>step.toolResults);
    }
    get staticToolResults() {
        return this.steps.flatMap((step)=>step.staticToolResults);
    }
    get dynamicToolResults() {
        return this.steps.flatMap((step)=>step.dynamicToolResults);
    }
    get sources() {
        return this.steps.flatMap((step)=>step.sources);
    }
    get finishReason() {
        return this.finalStep.finishReason;
    }
    get rawFinishReason() {
        return this.finalStep.rawFinishReason;
    }
    get warnings() {
        return this.steps.flatMap((step)=>step.warnings ?? []);
    }
    get providerMetadata() {
        return this.finalStep.providerMetadata;
    }
    get response() {
        return this.finalStep.response;
    }
    get responseMessages() {
        return [
            ...this.initialResponseMessages,
            ...this.steps.flatMap((step)=>step.response.messages)
        ];
    }
    get request() {
        return this.finalStep.request;
    }
    get usage() {
        return this.totalUsage;
    }
    get output() {
        if (this._output == null) throw new NoOutputGeneratedError();
        return this._output;
    }
};
//#endregion
//#region src/generate-text/tool-call.ts
const inputSchemaInputSymbol = Symbol("ai-sdk-tool-call-input-schema-input");
function setToolCallInputSchemaInput(toolCall, inputSchemaInput) {
    Object.defineProperty(toolCall, inputSchemaInputSymbol, {
        value: inputSchemaInput
    });
    return toolCall;
}
function getToolCallInputSchemaInput(toolCall) {
    return inputSchemaInputSymbol in toolCall ? {
        value: toolCall[inputSchemaInputSymbol]
    } : void 0;
}
//#endregion
//#region src/generate-text/parse-tool-call.ts
async function parseToolCall({ toolCall, tools, repairToolCall, refineToolInput, messages, instructions, abortSignal }) {
    try {
        if (tools == null) {
            if (toolCall.providerExecuted && toolCall.dynamic) return await refineParsedToolCallInput({
                toolCall: await parseProviderExecutedDynamicToolCall(toolCall),
                refineToolInput
            });
            throw new NoSuchToolError({
                toolName: toolCall.toolName
            });
        }
        try {
            return await refineParsedToolCallInput({
                toolCall: await doParseToolCall({
                    toolCall,
                    tools
                }),
                refineToolInput
            });
        } catch (error) {
            if (repairToolCall == null || !(NoSuchToolError.isInstance(error) || InvalidToolInputError.isInstance(error))) throw error;
            let repairedToolCall = null;
            try {
                abortSignal?.throwIfAborted();
                repairedToolCall = await waitForPromiseWithAbortSignal({
                    promise: repairToolCall({
                        toolCall,
                        tools,
                        inputSchema: async ({ toolName })=>{
                            const inputSchema = getOwn(tools, toolName)?.inputSchema;
                            return await (0, __TURBOPACK__imported__module__122199__1["lU"])(inputSchema).jsonSchema;
                        },
                        instructions,
                        system: instructions,
                        messages,
                        error,
                        abortSignal
                    }),
                    abortSignal
                });
            } catch (repairError) {
                abortSignal?.throwIfAborted();
                throw new ToolCallRepairError({
                    cause: repairError,
                    originalError: error
                });
            }
            if (repairedToolCall == null) throw error;
            const parsedRepairedToolCall = await refineParsedToolCallInput({
                toolCall: await doParseToolCall({
                    toolCall: repairedToolCall,
                    tools
                }),
                refineToolInput
            });
            abortSignal?.throwIfAborted();
            return parsedRepairedToolCall;
        }
    } catch (error) {
        abortSignal?.throwIfAborted();
        const parsedInput = await (0, __TURBOPACK__imported__module__122199__1["H9"])({
            text: toolCall.input
        });
        const input = parsedInput.success ? parsedInput.value : toolCall.input;
        const tool = getOwn(tools, toolCall.toolName);
        return {
            type: "tool-call",
            toolCallId: toolCall.toolCallId,
            toolName: toolCall.toolName,
            input,
            dynamic: true,
            invalid: true,
            error,
            title: tool?.title,
            providerExecuted: toolCall.providerExecuted,
            providerMetadata: toolCall.providerMetadata,
            ...tool?.metadata != null ? {
                toolMetadata: tool.metadata
            } : {}
        };
    }
}
async function waitForPromiseWithAbortSignal({ promise, abortSignal }) {
    if (abortSignal == null) return await promise;
    return await new Promise((resolve, reject)=>{
        const cleanup = ()=>{
            abortSignal.removeEventListener("abort", onAbort);
        };
        const onAbort = ()=>{
            cleanup();
            reject(abortSignal.reason);
        };
        Promise.resolve(promise).then((value)=>{
            cleanup();
            resolve(value);
        }).catch((error)=>{
            cleanup();
            reject(error);
        });
        abortSignal.addEventListener("abort", onAbort, {
            once: true
        });
        if (abortSignal.aborted) onAbort();
    });
}
async function refineParsedToolCallInput({ toolCall, refineToolInput }) {
    const refine = getOwn(refineToolInput, toolCall.toolName);
    if (refine == null) return toolCall;
    const refinedToolCall = {
        ...toolCall,
        input: await refine(toolCall.input)
    };
    const inputSchemaInput = getToolCallInputSchemaInput(toolCall);
    return inputSchemaInput == null ? refinedToolCall : setToolCallInputSchemaInput(refinedToolCall, inputSchemaInput.value);
}
async function parseProviderExecutedDynamicToolCall(toolCall) {
    const parseResult = toolCall.input.trim() === "" ? {
        success: true,
        value: {}
    } : await (0, __TURBOPACK__imported__module__122199__1["H9"])({
        text: toolCall.input
    });
    if (parseResult.success === false) throw new InvalidToolInputError({
        toolName: toolCall.toolName,
        toolInput: toolCall.input,
        cause: parseResult.error
    });
    return {
        type: "tool-call",
        toolCallId: toolCall.toolCallId,
        toolName: toolCall.toolName,
        input: parseResult.value,
        providerExecuted: true,
        dynamic: true,
        providerMetadata: toolCall.providerMetadata
    };
}
async function doParseToolCall({ toolCall, tools }) {
    const toolName = toolCall.toolName;
    const tool = getOwn(tools, toolName);
    if (tool == null) {
        if (toolCall.providerExecuted && toolCall.dynamic) return await parseProviderExecutedDynamicToolCall(toolCall);
        throw new NoSuchToolError({
            toolName: toolCall.toolName,
            availableTools: Object.keys(tools)
        });
    }
    const schema = (0, __TURBOPACK__imported__module__122199__1["lU"])(tool.inputSchema);
    const parseResult = toolCall.input.trim() === "" ? await (0, __TURBOPACK__imported__module__122199__1["RO"])({
        value: {},
        schema
    }) : await (0, __TURBOPACK__imported__module__122199__1["H9"])({
        text: toolCall.input,
        schema
    });
    if (parseResult.success === false) throw new InvalidToolInputError({
        toolName,
        toolInput: toolCall.input,
        cause: parseResult.error
    });
    return setToolCallInputSchemaInput(tool.type === "dynamic" ? {
        type: "tool-call",
        toolCallId: toolCall.toolCallId,
        toolName: toolCall.toolName,
        input: parseResult.value,
        providerExecuted: toolCall.providerExecuted,
        providerMetadata: toolCall.providerMetadata,
        ...tool.metadata != null ? {
            toolMetadata: tool.metadata
        } : {},
        dynamic: true,
        title: tool.title
    } : {
        type: "tool-call",
        toolCallId: toolCall.toolCallId,
        toolName,
        input: parseResult.value,
        providerExecuted: toolCall.providerExecuted,
        providerMetadata: toolCall.providerMetadata,
        ...tool.metadata != null ? {
            toolMetadata: tool.metadata
        } : {},
        title: tool.title
    }, parseResult.rawValue);
}
//#endregion
//#region src/generate-text/resolve-tool-approval.ts
/**
* Resolves the approval state for a tool call by checking user-supplied and tool-defined
* approval settings, and normalizes the result to the object status shape.
* User-defined approval settings take precedence over tool-defined settings.
* If no approval settings are provided, the tool call does not require approval.
*/ async function resolveToolApproval({ tools, toolCall, toolApproval, messages, toolsContext, runtimeContext }) {
    if (toolApproval != null && typeof toolApproval === "function") return normalizeToolApprovalStatus(await toolApproval({
        toolCall,
        tools,
        toolsContext,
        messages,
        runtimeContext
    }));
    const toolName = toolCall.toolName;
    const tool = getOwn(tools, toolName);
    const input = toolCall.input;
    const userDefinedToolApprovalStatus = getOwn(toolApproval, toolName);
    if (userDefinedToolApprovalStatus != null) return normalizeToolApprovalStatus(typeof userDefinedToolApprovalStatus === "function" ? await userDefinedToolApprovalStatus(input, {
        toolCallId: toolCall.toolCallId,
        messages,
        toolContext: await validateToolContext({
            toolName,
            context: getOwn(toolsContext, toolName),
            contextSchema: tool?.contextSchema
        }),
        runtimeContext
    }) : userDefinedToolApprovalStatus);
    if (tool?.needsApproval == null) return {
        type: "not-applicable"
    };
    return (typeof tool.needsApproval === "function" ? await tool.needsApproval(input, {
        toolCallId: toolCall.toolCallId,
        messages,
        context: await validateToolContext({
            toolName,
            context: getOwn(toolsContext, toolName),
            contextSchema: tool?.contextSchema
        })
    }) : tool.needsApproval) ? {
        type: "user-approval"
    } : {
        type: "not-applicable"
    };
}
function normalizeToolApprovalStatus(status) {
    return status === void 0 ? {
        type: "not-applicable"
    } : typeof status === "string" ? {
        type: status
    } : status;
}
//#endregion
//#region src/telemetry/filter-included-context.ts
/**
* Returns a shallow copy of the runtime context with only top-level
* properties marked for telemetry inclusion.
*/ function filterIncludedContext({ context, includeContext }) {
    if (context == null) return {};
    return Object.fromEntries(Object.entries(context).filter(([key])=>includeContext?.[key] === true));
}
function filterToolsContext({ toolsContext, includeToolsContext }) {
    if (includeToolsContext == null) return {};
    return Object.fromEntries(Object.entries(toolsContext).map(([toolName, toolContext])=>[
            toolName,
            filterToolContext({
                toolName,
                toolContext,
                includeToolsContext
            })
        ]));
}
function filterToolContext({ toolName, toolContext, includeToolsContext }) {
    const includeToolContext = includeToolsContext?.[toolName];
    return filterIncludedContext({
        context: toolContext,
        includeContext: includeToolContext
    });
}
//#endregion
//#region src/util/merge-callbacks.ts
/**
* Creates an async callback that invokes the provided callbacks in parallel.
* Undefined callbacks are skipped, and thrown or rejected callback errors are
* ignored.
*
* @param callbacks The callbacks to invoke for each event.
* @returns A callback that forwards each event to all callbacks and waits for
* them to settle.
*/ function mergeCallbacks(...callbacks) {
    return async (event)=>{
        await Promise.allSettled(callbacks.map(async (callback)=>{
            await callback?.(event);
        }));
    };
}
//#endregion
//#region src/telemetry/tracing-channel.ts
const AI_SDK_TELEMETRY_TRACING_CHANNEL = "ai:telemetry";
//#endregion
//#region src/util/is-node-runtime.ts
function isNodeRuntime() {
    return globalThis.process?.release?.name === "node";
}
//#endregion
//#region src/telemetry/redact-telemetry-credentials.ts
/**
* Apply provider-owned credential redaction on telemetry-only copies. Only visit SDK
* metadata containers, never arbitrary prompts, tool outputs, or user context.
*/ function redactTelemetryCredentials(value) {
    if (__TURBOPACK__imported__module__122199__1["jK"].isInstance(value)) return redactDownloadError(value);
    return replaceProperties(value, {
        args: __TURBOPACK__imported__module__122199__1["$c"],
        tools: redactTools,
        stepTools: redactTools,
        request: redactMetadata,
        response: redactMetadata,
        steps: (steps)=>mapArray(steps, redactTelemetryCredentials),
        finalStep: redactTelemetryCredentials,
        error: redactTelemetryCredentials,
        cause: redactTelemetryCredentials,
        errors: (errors)=>mapArray(errors, redactTelemetryCredentials),
        lastError: redactTelemetryCredentials,
        requestBodyValues: redactBody
    });
}
function redactDownloadError(error) {
    return new __TURBOPACK__imported__module__122199__1["jK"]({
        url: "[redacted]",
        statusCode: error.statusCode,
        statusText: error.statusText,
        message: "Failed to download a file."
    });
}
function redactMetadata(value) {
    return Array.isArray(value) ? mapArray(value, redactMetadata) : replaceProperties(value, {
        body: redactBody
    });
}
function redactBody(value) {
    return replaceProperties((0, __TURBOPACK__imported__module__122199__1["$c"])(value), {
        tools: redactTools
    });
}
function redactTools(value) {
    if (Array.isArray(value)) return mapArray(value, redactTelemetryCredentials);
    if (!isRecord1(value)) return value;
    return replaceProperties(value, Object.fromEntries(Object.keys(value).map((key)=>[
            key,
            redactTelemetryCredentials
        ])));
}
function isRecord1(value) {
    return value != null && typeof value === "object" && !Array.isArray(value);
}
function mapArray(value, redact) {
    if (!Array.isArray(value)) return value;
    const copy = value.map(redact);
    return copy.some((entry, index)=>entry !== value[index]) ? copy : value;
}
/** Preserve result getters and property descriptors without mutation. */ function replaceProperties(value, redactors) {
    if (!isRecord1(value)) return value;
    let descriptors;
    for (const [key, redact] of Object.entries(redactors)){
        const descriptor = Object.getOwnPropertyDescriptor(value, key);
        if (descriptor == null || !("value" in descriptor)) continue;
        const redacted = redact(descriptor.value);
        if (redacted !== descriptor.value) {
            descriptors ??= Object.getOwnPropertyDescriptors(value);
            descriptors[key] = {
                ...descriptor,
                value: redacted
            };
        }
    }
    if (descriptors == null) return value;
    const streamDescriptor = descriptors.stream;
    if (streamDescriptor?.writable && streamDescriptor.value instanceof ReadableStream) {
        const original = value;
        descriptors.stream = {
            configurable: streamDescriptor.configurable,
            enumerable: streamDescriptor.enumerable,
            get: ()=>original.stream,
            set: (stream)=>{
                original.stream = stream;
            }
        };
    }
    return Object.create(Object.getPrototypeOf(value), descriptors);
}
//#endregion
//#region src/telemetry/tracing-channel-publisher.ts
let diagnosticsChannelPromise;
/**
* Loads Node's diagnostics channel module only when the current runtime supports
* it. Unsupported runtimes and failed imports intentionally resolve to
* undefined so telemetry tracing never crashes user code.
*/ async function loadDiagnosticsChannel() {
    if (!isNodeRuntime()) return;
    if (diagnosticsChannelPromise == null) diagnosticsChannelPromise = Promise.resolve(loadBuiltinModule("node:diagnostics_channel"));
    return diagnosticsChannelPromise;
}
function loadBuiltinModule(id) {
    const processWithBuiltins = globalThis.process;
    try {
        return processWithBuiltins?.getBuiltinModule?.(id);
    } catch  {
        return;
    }
}
/**
* Runs an async operation inside the AI SDK telemetry tracing channel when
* tracing subscribers may exist. Without Node diagnostics-channel support,
* without tracingChannel support, or when the runtime reports no subscribers,
* this is a direct pass-through.
*
* The execution bookkeeping preserves the original model/tool result or error
* if tracing itself throws, and prevents falling back by calling `execute` a
* second time.
*/ async function runWithTracingChannelSpan(message, execute, recordResult = true) {
    const tracingChannel = (await loadDiagnosticsChannel())?.tracingChannel?.(AI_SDK_TELEMETRY_TRACING_CHANNEL);
    if (tracingChannel == null || tracingChannel.hasSubscribers === false) return await execute();
    let executePromise;
    let executionResult;
    let executionError;
    let hasExecutionResult = false;
    let hasExecutionError = false;
    const tracedExecute = ()=>{
        try {
            executePromise = Promise.resolve(execute());
        } catch (error) {
            executePromise = Promise.reject(error);
        }
        executePromise = executePromise.then((result)=>{
            executionResult = result;
            hasExecutionResult = true;
            return result;
        }, (error)=>{
            executionError = error;
            hasExecutionError = true;
            throw error;
        });
        return recordResult ? executePromise.then(redactTelemetryCredentials, (error)=>{
            throw redactTelemetryCredentials(error);
        }) : executePromise.then(()=>void 0, ()=>{
            throw new Error("AI SDK operation failed");
        });
    };
    try {
        await tracingChannel.tracePromise(tracedExecute, message);
        return executionResult;
    } catch  {
        if (hasExecutionError) throw executionError;
        if (hasExecutionResult) return executionResult;
        if (executePromise != null) return await executePromise;
        return await execute();
    }
}
/**
* Opens a long-lived tracing-channel span context and returns a runner that can
* re-enter that context later without changing stream setup timing.
*/ function openTelemetryChannelSpanContext({ message, completion, recordResult = true }) {
    if (!isNodeRuntime()) {
        Promise.resolve(completion).catch(()=>{});
        return;
    }
    const diagnosticsChannel = loadBuiltinModule("node:diagnostics_channel");
    const asyncHooks = loadBuiltinModule("node:async_hooks");
    const tracingChannel = diagnosticsChannel?.tracingChannel?.(AI_SDK_TELEMETRY_TRACING_CHANNEL);
    if (tracingChannel == null || tracingChannel.hasSubscribers === false || asyncHooks == null) {
        Promise.resolve(completion).catch(()=>{});
        return;
    }
    const context = message;
    let asyncResource;
    let asyncEndPublished = false;
    const safePublish = (publish)=>{
        try {
            publish();
        } catch  {}
    };
    const publishAsyncEnd = ({ result, error })=>{
        if (asyncEndPublished) return;
        asyncEndPublished = true;
        if (error !== void 0) {
            context.error = recordResult ? redactTelemetryCredentials(error) : /* @__PURE__ */ new Error("AI SDK operation failed");
            safePublish(()=>tracingChannel.error.publish(context));
        }
        if (recordResult && result !== void 0) context.result = redactTelemetryCredentials(result);
        safePublish(()=>tracingChannel.asyncEnd.publish(context));
    };
    safePublish(()=>{
        tracingChannel.start.runStores(context, ()=>{
            asyncResource = new asyncHooks.AsyncResource("ai.telemetry");
        });
    });
    safePublish(()=>tracingChannel.end.publish(context));
    Promise.resolve(completion).then((result)=>publishAsyncEnd({
            result
        }), (error)=>publishAsyncEnd({
            error
        }));
    return {
        run: (execute)=>asyncResource == null ? execute() : asyncResource.runInAsyncScope(execute)
    };
}
//#endregion
//#region src/telemetry/telemetry-registry.ts
/**
* Registers one or more telemetry integrations globally.
*/ function registerTelemetry(...integrations) {
    if (!globalThis.AI_SDK_TELEMETRY_INTEGRATIONS) globalThis.AI_SDK_TELEMETRY_INTEGRATIONS = [];
    globalThis.AI_SDK_TELEMETRY_INTEGRATIONS.push(...integrations);
}
function getGlobalTelemetryIntegrations() {
    return globalThis.AI_SDK_TELEMETRY_INTEGRATIONS ?? [];
}
//#endregion
//#region src/telemetry/filter-telemetry-event.ts
/**
* Filters SDK-owned content fields on a copy. Only descend into SDK event
* containers; user context has its own inclusion policy.
*/ function filterTelemetryEvent(event, telemetry) {
    const hideInputs = telemetry.recordInputs === false;
    const hideOutputs = telemetry.recordOutputs === false;
    if (!hideInputs && !hideOutputs || event == null || typeof event !== "object") return event;
    const filtered = Object.assign(Object.create(Object.getPrototypeOf(event)), event);
    const replace = (fields)=>{
        for (const [key, value] of Object.entries(fields))if (Object.hasOwn(event, key)) filtered[key] = value;
    };
    const isSpeech = filtered.operationId === "ai.generateSpeech";
    if (hideInputs) {
        replace({
            instructions: void 0,
            system: void 0,
            prompt: void 0,
            messages: [],
            promptMessages: [],
            experimental_steeringMessages: [],
            tools: void 0,
            stepTools: void 0,
            schema: void 0,
            schemaName: void 0,
            schemaDescription: void 0,
            ...typeof filtered.output === "object" ? {
                output: void 0
            } : {},
            providerOptions: {},
            value: "",
            values: [],
            query: "",
            documents: [],
            state: Array.isArray(filtered.state) ? [] : typeof filtered.state === "string" ? "" : {},
            questions: {},
            fields: {},
            referenceDate: void 0,
            ...isSpeech ? {
                text: ""
            } : {}
        });
        if (filtered.toolCall != null) filtered.toolCall = {
            ...filtered.toolCall,
            input: void 0
        };
        if (filtered.toolOutput != null) filtered.toolOutput = {
            ...filtered.toolOutput,
            input: void 0
        };
        if (Array.isArray(filtered.ranking)) filtered.ranking = filtered.ranking.map((entry)=>"document" in entry ? {
                ...entry,
                document: typeof entry.document === "string" ? "" : {}
            } : entry);
    }
    if (hideOutputs) {
        replace({
            content: [],
            ...!isSpeech ? {
                text: ""
            } : {},
            reasoning: Array.isArray(filtered.reasoning) ? [] : void 0,
            reasoningText: void 0,
            files: [],
            sources: [],
            toolCalls: [],
            staticToolCalls: [],
            dynamicToolCalls: [],
            toolResults: [],
            staticToolResults: [],
            dynamicToolResults: [],
            responseMessages: [],
            object: void 0,
            objectText: "",
            embedding: [],
            embeddings: [],
            ranking: [],
            answers: {},
            segments: [],
            words: []
        });
        if (filtered.toolOutput != null) filtered.toolOutput = {
            ...filtered.toolOutput,
            output: void 0,
            error: void 0
        };
    }
    replace({
        providerMetadata: void 0,
        error: filtered.error == null ? filtered.error : /* @__PURE__ */ new Error("AI SDK operation failed")
    });
    for (const key of [
        "toolCall",
        "toolOutput"
    ]){
        const toolEvent = filtered[key];
        if (toolEvent != null && typeof toolEvent === "object") filtered[key] = {
            ...toolEvent,
            providerMetadata: void 0,
            ..."error" in toolEvent ? {
                error: toolEvent.error == null ? toolEvent.error : /* @__PURE__ */ new Error("AI SDK operation failed")
            } : {}
        };
    }
    for (const key of [
        "request",
        "response"
    ]){
        const filterMetadata = (metadata)=>{
            if (metadata == null || typeof metadata !== "object") return metadata;
            const filteredMetadata = {
                ...metadata
            };
            delete filteredMetadata.body;
            if (key === "request" ? hideInputs : hideOutputs) {
                if ("messages" in metadata) filteredMetadata.messages = [];
                if ("instructions" in metadata) filteredMetadata.instructions = void 0;
            }
            return filteredMetadata;
        };
        const metadata = filtered[key];
        if (metadata != null) filtered[key] = Array.isArray(metadata) ? metadata.map(filterMetadata) : filterMetadata(metadata);
    }
    if (Array.isArray(filtered.steps)) filtered.steps = filtered.steps.map((step)=>filterTelemetryEvent(step, telemetry));
    if (Object.hasOwn(event, "finalStep")) filtered.finalStep = filterTelemetryEvent(filtered.finalStep, telemetry);
    return filtered;
}
//#endregion
//#region src/telemetry/create-telemetry-dispatcher.ts
function augmentEvent(event, telemetry, filterContext = false) {
    const augmentedEvent = Object.assign(Object.create(Object.getPrototypeOf(event)), event, {
        recordInputs: telemetry.recordInputs,
        recordOutputs: telemetry.recordOutputs,
        functionId: telemetry.functionId,
        aiVersion: VERSION1
    });
    if (filterContext && event != null && typeof event === "object" && "runtimeContext" in event) augmentedEvent.runtimeContext = filterIncludedContext({
        context: event.runtimeContext,
        includeContext: telemetry.includeRuntimeContext
    });
    if (filterContext && event != null && typeof event === "object") {
        if ("toolsContext" in event) augmentedEvent.toolsContext = filterToolsContext({
            toolsContext: event.toolsContext,
            includeToolsContext: telemetry.includeToolsContext
        });
        else if ("toolContext" in event && event.toolContext != null && "toolCall" in event && event.toolCall != null && typeof event.toolCall === "object" && "toolName" in event.toolCall) augmentedEvent.toolContext = filterToolContext({
            toolName: event.toolCall.toolName,
            toolContext: event.toolContext,
            includeToolsContext: telemetry.includeToolsContext
        });
    }
    return redactTelemetryCredentials(filterTelemetryEvent(augmentedEvent, telemetry));
}
/**
* Creates a telemetry dispatcher that sends telemetry events
* to the resolved set of integrations.
*
* When per-call integrations are provided, they take precedence over the globally
* registered integrations for that call. When no per-call integrations are
* provided, the globally registered integrations are used.
*
* @param args.telemetry - Optional per-call telemetry settings and integrations.
*
* @returns A telemetry dispatcher that fans out lifecycle events to the
* resolved set of integrations.
*/ function createTelemetryDispatcher({ telemetry }) {
    if (telemetry?.isEnabled === false) return {};
    const localIntegrations = telemetry?.integrations;
    const integrations = localIntegrations != null ? (0, __TURBOPACK__imported__module__122199__1["jf"])(localIntegrations) : getGlobalTelemetryIntegrations();
    const telemetryMetadata = {
        recordInputs: telemetry?.recordInputs,
        recordOutputs: telemetry?.recordOutputs,
        functionId: telemetry?.functionId,
        includeRuntimeContext: telemetry?.includeRuntimeContext,
        includeToolsContext: telemetry?.includeToolsContext
    };
    const recordResult = telemetry?.recordInputs !== false && telemetry?.recordOutputs !== false;
    const mergeTelemetryCallback = (key, deprecatedKey)=>{
        const integrationCallbacks = integrations.map((integration)=>{
            const callback = integration[key] ?? (deprecatedKey == null ? void 0 : integration[deprecatedKey]);
            return typeof callback === "function" ? callback.bind(integration) : void 0;
        }).filter(Boolean).map((callback)=>(event)=>callback(augmentEvent(event, telemetryMetadata)));
        if (integrationCallbacks.length === 0) return;
        const mergedIntegrationCallback = mergeCallbacks(...integrationCallbacks);
        return async (event)=>{
            await mergedIntegrationCallback(event);
        };
    };
    const onStepEnd = mergeTelemetryCallback("onStepEnd");
    const onStepFinish = mergeTelemetryCallback("onStepFinish");
    const executeLanguageModelCallWrappers = integrations.map((integration)=>integration.executeLanguageModelCall?.bind(integration)).filter(Boolean);
    const executeToolWrappers = integrations.map((integration)=>integration.executeTool?.bind(integration)).filter(Boolean);
    return {
        runInTracingChannelSpan: async ({ type, event, execute })=>await runWithTracingChannelSpan({
                type,
                event: augmentEvent(event, telemetryMetadata, true)
            }, execute, recordResult),
        startTracingChannelContext: ({ type, event, completion })=>openTelemetryChannelSpanContext({
                message: {
                    type,
                    event: augmentEvent(event, telemetryMetadata, true)
                },
                completion,
                recordResult
            }),
        onStart: mergeTelemetryCallback("onStart"),
        onStepStart: mergeTelemetryCallback("onStepStart"),
        onLanguageModelCallStart: mergeTelemetryCallback("onLanguageModelCallStart"),
        onLanguageModelCallEnd: mergeTelemetryCallback("onLanguageModelCallEnd"),
        onToolExecutionStart: mergeTelemetryCallback("onToolExecutionStart"),
        onToolExecutionEnd: mergeTelemetryCallback("onToolExecutionEnd"),
        onStepEnd: onStepEnd == null && onStepFinish == null ? void 0 : mergeCallbacks(onStepEnd, onStepFinish),
        onStepError: mergeTelemetryCallback("onStepError"),
        onObjectStepStart: mergeTelemetryCallback("onObjectStepStart"),
        onObjectStepEnd: mergeTelemetryCallback("onObjectStepEnd"),
        onEmbedStart: mergeTelemetryCallback("onEmbedStart"),
        onEmbedEnd: mergeTelemetryCallback("onEmbedEnd"),
        onRerankStart: mergeTelemetryCallback("onRerankStart"),
        onRerankEnd: mergeTelemetryCallback("onRerankEnd"),
        experimental_onDecideStart: mergeTelemetryCallback("experimental_onDecideStart", "experimental_onEvaluateStart"),
        experimental_onDecisionModelCallStart: mergeTelemetryCallback("experimental_onDecisionModelCallStart", "experimental_onEvaluationModelCallStart"),
        experimental_onDecisionModelCallEnd: mergeTelemetryCallback("experimental_onDecisionModelCallEnd", "experimental_onEvaluationModelCallEnd"),
        experimental_onDecideEnd: mergeTelemetryCallback("experimental_onDecideEnd", "experimental_onEvaluateEnd"),
        experimental_onExtractStart: mergeTelemetryCallback("experimental_onExtractStart"),
        experimental_onExtractionModelCallStart: mergeTelemetryCallback("experimental_onExtractionModelCallStart"),
        experimental_onExtractionModelCallEnd: mergeTelemetryCallback("experimental_onExtractionModelCallEnd"),
        experimental_onExtractEnd: mergeTelemetryCallback("experimental_onExtractEnd"),
        experimental_onStreamTranscriptionStart: mergeTelemetryCallback("experimental_onStreamTranscriptionStart"),
        experimental_onStreamTranscriptionEnd: mergeTelemetryCallback("experimental_onStreamTranscriptionEnd"),
        onEnd: mergeTelemetryCallback("onEnd"),
        onAbort: mergeTelemetryCallback("onAbort"),
        onError: mergeTelemetryCallback("onError"),
        /**
		* Runs provider calls inside integration-specific context so
		* auto-instrumented provider requests can be associated with model work.
		*/ executeLanguageModelCall: async ({ execute, ...event })=>{
            const augmentedEvent = augmentEvent(event, telemetryMetadata);
            let wrappedExecute = execute;
            for (const executeWrapper of executeLanguageModelCallWrappers){
                const innerExecute = wrappedExecute;
                wrappedExecute = async ()=>{
                    const originals = /* @__PURE__ */ new Map();
                    const redact = (original)=>{
                        const redacted = redactTelemetryCredentials(original);
                        if (redacted !== original) originals.set(redacted, original);
                        return redacted;
                    };
                    const restore = (value)=>originals.has(value) ? originals.get(value) : value;
                    try {
                        return restore(await executeWrapper({
                            ...augmentedEvent,
                            execute: async ()=>{
                                try {
                                    return redact(await innerExecute());
                                } catch (error) {
                                    throw redact(error);
                                }
                            }
                        }));
                    } catch (error) {
                        throw restore(error);
                    }
                };
            }
            return await runWithTracingChannelSpan({
                type: "languageModelCall",
                event: augmentedEvent
            }, wrappedExecute, recordResult);
        },
        /**
		* Composes all `executeTool` wrappers around the original tool execution.
		* Each wrapper receives an `execute` function that calls the next wrapper in
		* the chain, so integrations can establish nested telemetry context before
		* delegating to the underlying tool.
		*/ executeTool: async ({ execute, ...event })=>{
            const augmentedEvent = augmentEvent(event, telemetryMetadata);
            let wrappedExecute = execute;
            for (const executeWrapper of executeToolWrappers){
                const innerExecute = wrappedExecute;
                wrappedExecute = ()=>executeWrapper({
                        ...augmentedEvent,
                        execute: innerExecute
                    });
            }
            return await wrappedExecute();
        }
    };
}
//#endregion
//#region src/generate-text/reasoning.ts
function asReasoningText(reasoningParts) {
    const reasoningText = reasoningParts.map((part)=>"text" in part ? part.text : "").join("");
    return reasoningText.length > 0 ? reasoningText : void 0;
}
//#endregion
//#region src/generate-text/step-result.ts
var DefaultStepResult = class {
    constructor({ callId, stepNumber, provider, modelId, runtimeContext, toolsContext, content, finishReason, rawFinishReason, usage, performance, warnings, request, response, providerMetadata, steeringMessages }){
        this.callId = callId;
        this.stepNumber = stepNumber;
        this.model = {
            provider,
            modelId
        };
        this.runtimeContext = runtimeContext;
        this.toolsContext = toolsContext;
        this.content = content;
        this.finishReason = finishReason;
        this.rawFinishReason = rawFinishReason;
        this.usage = usage;
        this.performance = performance;
        this.warnings = warnings;
        this.request = request;
        this.response = response;
        this.providerMetadata = providerMetadata;
        if (steeringMessages != null && steeringMessages.length > 0) this.experimental_steeringMessages = steeringMessages;
    }
    get text() {
        return this.content.filter((part)=>part.type === "text").map((part)=>part.text).join("");
    }
    get reasoning() {
        return convertFromReasoningOutputs(this.content.filter((part)=>part.type === "reasoning" || part.type === "reasoning-file"));
    }
    get reasoningText() {
        return asReasoningText(this.reasoning);
    }
    get files() {
        return this.content.filter((part)=>part.type === "file").map((part)=>part.file);
    }
    get sources() {
        return this.content.filter((part)=>part.type === "source");
    }
    get toolCalls() {
        return this.content.filter((part)=>part.type === "tool-call");
    }
    get staticToolCalls() {
        return this.toolCalls.filter((toolCall)=>toolCall.dynamic !== true);
    }
    get dynamicToolCalls() {
        return this.toolCalls.filter((toolCall)=>toolCall.dynamic === true);
    }
    get toolResults() {
        return this.content.filter((part)=>part.type === "tool-result");
    }
    get staticToolResults() {
        return this.toolResults.filter((toolResult)=>toolResult.dynamic !== true);
    }
    get dynamicToolResults() {
        return this.toolResults.filter((toolResult)=>toolResult.dynamic === true);
    }
};
//#endregion
//#region src/generate-text/restricted-telemetry-dispatcher.ts
/**
* Creates a copy of a step result whose runtime context only contains
* top-level properties marked for telemetry inclusion.
*/ function restrictStepResult({ step, includeRuntimeContext, includeToolsContext }) {
    return new DefaultStepResult({
        callId: step.callId,
        stepNumber: step.stepNumber,
        provider: step.model.provider,
        modelId: step.model.modelId,
        runtimeContext: filterIncludedContext({
            context: step.runtimeContext,
            includeContext: includeRuntimeContext
        }),
        toolsContext: filterToolsContext({
            toolsContext: step.toolsContext,
            includeToolsContext
        }),
        content: step.content,
        finishReason: step.finishReason,
        rawFinishReason: step.rawFinishReason,
        usage: step.usage,
        performance: step.performance,
        warnings: step.warnings,
        request: step.request,
        response: step.response,
        providerMetadata: step.providerMetadata,
        steeringMessages: step.experimental_steeringMessages
    });
}
/**
* Creates a telemetry dispatcher that only includes configured runtime context
* properties in text-generation lifecycle events before dispatching them.
*/ function createRestrictedTelemetryDispatcher({ telemetry, includeRuntimeContext, includeToolsContext }) {
    const telemetryDispatcher = createTelemetryDispatcher({
        telemetry
    });
    const restrictStepStartEvent = (event)=>({
            ...event,
            runtimeContext: filterIncludedContext({
                context: event.runtimeContext,
                includeContext: includeRuntimeContext
            }),
            steps: event.steps.map((step)=>restrictStepResult({
                    step,
                    includeRuntimeContext,
                    includeToolsContext
                })),
            toolsContext: filterToolsContext({
                toolsContext: event.toolsContext,
                includeToolsContext
            })
        });
    return {
        ...telemetryDispatcher,
        onStart: (event)=>telemetryDispatcher.onStart?.({
                ...event,
                runtimeContext: filterIncludedContext({
                    context: event.runtimeContext,
                    includeContext: includeRuntimeContext
                }),
                toolsContext: filterToolsContext({
                    toolsContext: event.toolsContext,
                    includeToolsContext
                })
            }),
        onStepStart: (event)=>telemetryDispatcher.onStepStart?.(restrictStepStartEvent(event)),
        onStepEnd: (event)=>telemetryDispatcher.onStepEnd?.(restrictStepResult({
                step: event,
                includeRuntimeContext,
                includeToolsContext
            })),
        onStepFinish: (event)=>telemetryDispatcher.onStepEnd?.(restrictStepResult({
                step: event,
                includeRuntimeContext,
                includeToolsContext
            })),
        onStepError: (event)=>telemetryDispatcher.onStepError?.(restrictStepStartEvent(event)),
        onEnd: (event)=>telemetryDispatcher.onEnd?.(((restrictedSteps)=>{
                return {
                    ...event,
                    runtimeContext: filterIncludedContext({
                        context: event.runtimeContext,
                        includeContext: includeRuntimeContext
                    }),
                    steps: restrictedSteps,
                    finalStep: restrictedSteps.at(-1),
                    toolsContext: filterToolsContext({
                        toolsContext: event.toolsContext,
                        includeToolsContext
                    })
                };
            })(event.steps.map((step)=>restrictStepResult({
                    step,
                    includeRuntimeContext,
                    includeToolsContext
                })))),
        onAbort: (event)=>telemetryDispatcher.onAbort?.({
                ...event,
                steps: event.steps.map((step)=>restrictStepResult({
                        step,
                        includeRuntimeContext,
                        includeToolsContext
                    }))
            }),
        onToolExecutionStart: (event)=>telemetryDispatcher.onToolExecutionStart?.({
                ...event,
                toolContext: filterToolContext({
                    toolName: event.toolCall.toolName,
                    toolContext: event.toolContext,
                    includeToolsContext
                })
            }),
        onToolExecutionEnd: (event)=>telemetryDispatcher.onToolExecutionEnd?.({
                ...event,
                toolContext: filterToolContext({
                    toolName: event.toolCall.toolName,
                    toolContext: event.toolContext,
                    includeToolsContext
                })
            })
    };
}
//#endregion
//#region src/util/is-deep-equal-data.ts
/**
* Performs a deep-equal comparison of two parsed JSON objects.
*
* @param {any} obj1 - The first object to compare.
* @param {any} obj2 - The second object to compare.
* @returns {boolean} - Returns true if the two objects are deeply equal, false otherwise.
*/ function isDeepEqualData(obj1, obj2) {
    if (obj1 === obj2) return true;
    if (obj1 == null || obj2 == null) return false;
    if (typeof obj1 !== "object" && typeof obj2 !== "object") return obj1 === obj2;
    if (obj1.constructor !== obj2.constructor) return false;
    if (obj1 instanceof Date && obj2 instanceof Date) return obj1.getTime() === obj2.getTime();
    if (Array.isArray(obj1)) {
        if (obj1.length !== obj2.length) return false;
        for(let i = 0; i < obj1.length; i++)if (!isDeepEqualData(obj1[i], obj2[i])) return false;
        return true;
    }
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) return false;
    for (const key of keys1){
        if (!keys2.includes(key)) return false;
        if (!isDeepEqualData(obj1[key], obj2[key])) return false;
    }
    return true;
}
//#endregion
//#region src/generate-text/to-response-messages.ts
/**
* Converts the result of a `generateText` or `streamText` call to a list of response messages.
*/ async function toResponseMessages({ content: inputContent, tools }) {
    const responseMessages = [];
    const toolCallOrder = /* @__PURE__ */ new Map();
    const content = [];
    for (const part of inputContent){
        if (part.type === "source") continue;
        if ((part.type === "tool-result" || part.type === "tool-error") && !part.providerExecuted) continue;
        if (part.type === "text" && part.text.length === 0 && part.providerMetadata == null) continue;
        switch(part.type){
            case "text":
                content.push({
                    type: "text",
                    text: part.text,
                    providerOptions: part.providerMetadata
                });
                break;
            case "custom":
                content.push({
                    type: "custom",
                    kind: part.kind,
                    providerOptions: part.providerMetadata
                });
                break;
            case "reasoning":
                content.push({
                    type: "reasoning",
                    text: part.text,
                    providerOptions: part.providerMetadata
                });
                break;
            case "file":
                content.push({
                    type: "file",
                    data: part.file.base64,
                    mediaType: part.file.mediaType,
                    providerOptions: part.providerMetadata
                });
                break;
            case "reasoning-file":
                content.push({
                    type: "reasoning-file",
                    data: part.file.base64,
                    mediaType: part.file.mediaType,
                    providerOptions: part.providerMetadata
                });
                break;
            case "tool-call":
                if (!toolCallOrder.has(part.toolCallId)) toolCallOrder.set(part.toolCallId, toolCallOrder.size);
                content.push({
                    type: "tool-call",
                    toolCallId: part.toolCallId,
                    toolName: part.toolName,
                    input: part.invalid && typeof part.input !== "object" ? {} : part.input,
                    providerExecuted: part.providerExecuted,
                    providerOptions: part.providerMetadata
                });
                break;
            case "tool-result":
                {
                    const output = await createToolModelOutput({
                        toolCallId: part.toolCallId,
                        input: part.input,
                        tool: getOwn(tools, part.toolName),
                        output: part.output,
                        errorMode: "none"
                    });
                    content.push({
                        type: "tool-result",
                        toolCallId: part.toolCallId,
                        toolName: part.toolName,
                        output,
                        providerOptions: part.providerMetadata
                    });
                    break;
                }
            case "tool-error":
                {
                    const output = await createToolModelOutput({
                        toolCallId: part.toolCallId,
                        input: part.input,
                        tool: getOwn(tools, part.toolName),
                        output: part.error,
                        errorMode: "json"
                    });
                    content.push({
                        type: "tool-result",
                        toolCallId: part.toolCallId,
                        toolName: part.toolName,
                        output,
                        providerOptions: part.providerMetadata
                    });
                    break;
                }
            case "tool-approval-request":
                const inputSchemaInput = getToolCallInputSchemaInput(part.toolCall);
                content.push({
                    type: "tool-approval-request",
                    approvalId: part.approvalId,
                    toolCallId: part.toolCall.toolCallId,
                    ...part.reason != null ? {
                        reason: part.reason
                    } : {},
                    isAutomatic: part.isAutomatic,
                    ...part.signature != null ? {
                        signature: part.signature
                    } : {},
                    ...inputSchemaInput != null && !isDeepEqualData(inputSchemaInput.value, part.toolCall.input) ? {
                        inputSchemaInput: inputSchemaInput.value
                    } : {}
                });
        }
    }
    if (content.length > 0) responseMessages.push({
        role: "assistant",
        content
    });
    const toolResultContent = [];
    for (const part of inputContent){
        if (part.type !== "tool-approval-response" && part.type !== "tool-result" && part.type !== "tool-error") continue;
        if (part.type === "tool-approval-response") {
            toolResultContent.push({
                type: "tool-approval-response",
                approvalId: part.approvalId,
                approved: part.approved,
                reason: part.reason,
                providerExecuted: part.providerExecuted
            });
            if (part.approved === false) toolResultContent.push({
                type: "tool-result",
                toolCallId: part.toolCall.toolCallId,
                toolName: part.toolCall.toolName,
                output: {
                    type: "execution-denied",
                    reason: part.reason
                }
            });
            continue;
        }
        if (part.providerExecuted) continue;
        const output = await createToolModelOutput({
            toolCallId: part.toolCallId,
            input: part.input,
            tool: getOwn(tools, part.toolName),
            output: part.type === "tool-result" ? part.output : part.error,
            errorMode: part.type === "tool-error" ? "text" : "none"
        });
        toolResultContent.push({
            type: "tool-result",
            toolCallId: part.toolCallId,
            toolName: part.toolName,
            output,
            ...part.providerMetadata != null ? {
                providerOptions: part.providerMetadata
            } : {}
        });
    }
    if (toolResultContent.length > 0) responseMessages.push({
        role: "tool",
        content: sortToolResultContentByToolCallOrder({
            toolResultContent,
            toolCallOrder
        })
    });
    return responseMessages;
}
function sortToolResultContentByToolCallOrder({ toolResultContent, toolCallOrder }) {
    const sortedToolResults = toolResultContent.filter((part)=>part.type === "tool-result").map((part, index)=>({
            part,
            index
        })).sort((a, b)=>{
        const aOrder = toolCallOrder.get(a.part.toolCallId);
        const bOrder = toolCallOrder.get(b.part.toolCallId);
        if (aOrder == null && bOrder == null) return a.index - b.index;
        if (aOrder == null) return 1;
        if (bOrder == null) return -1;
        return aOrder - bOrder || a.index - b.index;
    }).map(({ part })=>part);
    let toolResultIndex = 0;
    return toolResultContent.map((part)=>part.type === "tool-result" ? sortedToolResults[toolResultIndex++] : part);
}
//#endregion
//#region src/util/canonical-hash.ts
const encoder$1 = new TextEncoder();
/**
* Deterministic JSON serialization: object keys are sorted so that two
* structurally-equal values always produce the same string regardless of key
* insertion order. Used as the input to content hashing.
*/ function canonicalJSON(value) {
    if (value === null || value === void 0) return JSON.stringify(value);
    if (typeof value !== "object") return JSON.stringify(value);
    if (Array.isArray(value)) return `[${value.map((element)=>element === void 0 ? "null" : canonicalJSON(element)).join(",")}]`;
    return `{${Object.keys(value).sort().map((k)=>`${JSON.stringify(k)}:${canonicalJSON(value[k])}`).join(",")}}`;
}
function toBase64url(bytes) {
    return (0, __TURBOPACK__imported__module__122199__1["t7"])(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
/**
* Canonical SHA-256 digest (base64url) of an arbitrary JSON-serializable value.
*/ async function hashCanonical(value) {
    const digest = await crypto.subtle.digest("SHA-256", encoder$1.encode(canonicalJSON(value)));
    return toBase64url(new Uint8Array(digest));
}
//#endregion
//#region src/generate-text/tool-approval-signature.ts
const encoder = new TextEncoder();
function fromBase64url(str) {
    return (0, __TURBOPACK__imported__module__122199__1["d_"])(str);
}
async function importKey(secret) {
    const keyData = typeof secret === "string" ? encoder.encode(secret) : secret;
    return crypto.subtle.importKey("raw", keyData, {
        name: "HMAC",
        hash: "SHA-256"
    }, false, [
        "sign",
        "verify"
    ]);
}
function buildPayload(approvalId, toolCallId, toolName, inputDigest) {
    return encoder.encode(JSON.stringify([
        "ai-sdk-tool-approval-v1",
        approvalId,
        toolCallId,
        toolName,
        inputDigest
    ]));
}
function buildLegacyPayload(approvalId, toolCallId, toolName, inputDigest) {
    return encoder.encode(`${approvalId}\n${toolCallId}\n${toolName}\n${inputDigest}`);
}
async function signToolApproval({ secret, approvalId, toolCallId, toolName, input }) {
    const key = await importKey(secret);
    const payload = buildPayload(approvalId, toolCallId, toolName, await hashCanonical(input));
    const sig = await crypto.subtle.sign("HMAC", key, payload);
    return toBase64url(new Uint8Array(sig));
}
async function verifyToolApprovalSignature({ secret, signature, approvalId, toolCallId, toolName, input }) {
    const key = await importKey(secret);
    const inputDigest = await hashCanonical(input);
    const sigBytes = fromBase64url(signature);
    const payload = buildPayload(approvalId, toolCallId, toolName, inputDigest);
    if (await crypto.subtle.verify("HMAC", key, sigBytes, payload)) return true;
    if (!approvalId.includes("\n") && !toolCallId.includes("\n") && !toolName.includes("\n")) {
        const legacyPayload = buildLegacyPayload(approvalId, toolCallId, toolName, inputDigest);
        return crypto.subtle.verify("HMAC", key, sigBytes, legacyPayload);
    }
    return false;
}
async function maybeSignApproval({ secret, approvalId, toolCallId, toolName, input }) {
    if (secret == null) return void 0;
    return signToolApproval({
        secret,
        approvalId,
        toolCallId,
        toolName,
        input
    });
}
//#endregion
//#region src/generate-text/validate-tool-approvals.ts
/**
* Re-validates approved tool approvals reconstructed from client-supplied
* message history before they are executed. Checks HMAC signature (when
* configured), input schema, and approval policy.
*/ async function validateApprovedToolApprovals({ approvedToolApprovals, tools, toolApproval, messages, toolsContext, runtimeContext, toolApprovalSecret, refineToolInput }) {
    const approved = [];
    const denied = [];
    const invalid = [];
    for (const collectedApproval of approvedToolApprovals){
        const tool = getOwn(tools, collectedApproval.toolCall.toolName);
        const { toolMetadata: _toolMetadata, dynamic: _dynamic, ...toolCallFromHistory } = collectedApproval.toolCall;
        const approval = {
            ...collectedApproval,
            toolCall: {
                ...toolCallFromHistory,
                ...tool?.metadata != null ? {
                    toolMetadata: tool.metadata
                } : {},
                ...tool?.type === "dynamic" ? {
                    dynamic: true
                } : {},
                title: tool?.title
            }
        };
        const { approvalRequest, toolCall } = approval;
        if (toolApprovalSecret != null) {
            if (approvalRequest.signature == null) throw new InvalidToolApprovalSignatureError({
                approvalId: approvalRequest.approvalId,
                toolCallId: toolCall.toolCallId,
                reason: "missing signature"
            });
            if (!await verifyToolApprovalSignature({
                secret: toolApprovalSecret,
                signature: approvalRequest.signature,
                approvalId: approvalRequest.approvalId,
                toolCallId: toolCall.toolCallId,
                toolName: toolCall.toolName,
                input: toolCall.input
            })) throw new InvalidToolApprovalSignatureError({
                approvalId: approvalRequest.approvalId,
                toolCallId: toolCall.toolCallId,
                reason: "invalid signature"
            });
        }
        if ((0, __TURBOPACK__imported__module__122199__1["wP"])(tool) && tool.inputSchema != null) {
            let validationError;
            try {
                const approvedInput = structuredClone(toolCall.input);
                const hasInputSchemaInput = Object.prototype.hasOwnProperty.call(approvalRequest, "inputSchemaInput");
                const validation = await (0, __TURBOPACK__imported__module__122199__1["RO"])({
                    value: structuredClone(hasInputSchemaInput ? approvalRequest.inputSchemaInput : toolCall.input),
                    schema: (0, __TURBOPACK__imported__module__122199__1["lU"])(tool.inputSchema)
                });
                if (!validation.success) validationError = validation.error;
                else {
                    const revalidatedToolCall = await refineParsedToolCallInput({
                        toolCall: {
                            ...toolCall,
                            input: validation.value
                        },
                        refineToolInput
                    });
                    if (!isDeepEqualData(structuredClone(revalidatedToolCall.input), approvedInput)) validationError = /* @__PURE__ */ new Error("Approved tool input does not match the validated schema output.");
                }
            } catch (error) {
                validationError = error;
            }
            if (validationError != null) {
                invalid.push({
                    ...approval,
                    error: new InvalidToolInputError({
                        toolName: toolCall.toolName,
                        toolInput: JSON.stringify(toolCall.input),
                        cause: validationError
                    })
                });
                continue;
            }
        }
        const approvalStatus = await resolveToolApproval({
            tools,
            toolApproval,
            toolCall,
            messages,
            toolsContext,
            runtimeContext
        });
        if (approvalStatus.type === "denied") denied.push({
            ...approval,
            approvalResponse: {
                ...approval.approvalResponse,
                approved: false,
                reason: approvalStatus.reason ?? approval.approvalResponse.reason
            }
        });
        else approved.push(approval);
    }
    return {
        approvedToolApprovals: approved,
        deniedToolApprovals: denied,
        invalidToolApprovals: invalid
    };
}
//#endregion
//#region src/generate-text/tool-call-concurrency.ts
/**
* Validates the maximum number of tool calls that may execute concurrently.
*/ function prepareToolCallConcurrency(toolCallConcurrency) {
    if (toolCallConcurrency == null) return;
    if (!Number.isInteger(toolCallConcurrency)) throw new InvalidArgumentError({
        parameter: "toolCallConcurrency",
        value: toolCallConcurrency,
        message: "toolCallConcurrency must be an integer"
    });
    if (toolCallConcurrency < 1) throw new InvalidArgumentError({
        parameter: "toolCallConcurrency",
        value: toolCallConcurrency,
        message: "toolCallConcurrency must be >= 1"
    });
    return toolCallConcurrency;
}
/**
* Maps items with an optional concurrency limit while preserving result order.
*
* Workers claim items in input order. When the signal is aborted or an
* execution rejects, no additional queued items are started.
*/ async function mapWithConcurrency({ items, concurrency, abortSignal, execute }) {
    if (concurrency == null || concurrency >= items.length) return Promise.all(items.map(execute));
    const results = new Array(items.length);
    let nextIndex = 0;
    let stopped = false;
    const worker = async ()=>{
        while(!stopped){
            abortSignal?.throwIfAborted();
            const index = nextIndex++;
            if (index >= items.length) return;
            try {
                results[index] = await execute(items[index], index);
            } catch (error) {
                stopped = true;
                throw error;
            }
        }
    };
    await Promise.all(Array.from({
        length: Math.min(concurrency, items.length)
    }, worker));
    return results;
}
//#endregion
//#region src/util/async-iterable-stream.ts
/**
* Wraps a ReadableStream and returns an object that is both a ReadableStream and an AsyncIterable.
* This enables consumption of the stream using for-await-of, with proper resource cleanup on early exit or error.
*
* @template T The type of the stream's chunks.
* @param source The source ReadableStream to wrap.
* @returns An AsyncIterableStream that can be used as both a ReadableStream and an AsyncIterable.
*/ function createAsyncIterableStream(source) {
    return asAsyncIterableStream(source.pipeThrough(new TransformStream()));
}
/**
* Attaches the async iterator protocol to an existing ReadableStream in place,
* turning it into an AsyncIterableStream without piping through an additional
* TransformStream.
*
* Use this when the stream is already known to be fresh and exclusively owned
* (e.g. the readable side of a TransformStream created for this consumer).
* Adding an extra `pipeThrough` in that situation creates a chain of two
* transforms fed by an active upstream pipe, which can surface a spurious
* unhandled `undefined` rejection when the consumer cancels early (observed on
* Node.js 26). {@link createAsyncIterableStream} wraps this after adding a
* fresh transform for callers that may pass shared or locked streams.
*
* @template T The type of the stream's chunks.
* @param stream The ReadableStream to augment. It must be fresh and unlocked.
* @returns The same stream, augmented with the async iterator protocol.
*/ function asAsyncIterableStream(stream) {
    /**
	* Implements the async iterator protocol for the stream.
	* Ensures proper cleanup (cancelling and releasing the reader) on completion, early exit, or error.
	*/ stream[Symbol.asyncIterator] = function() {
        const reader = this.getReader();
        let finished = false;
        /**
		* Cleans up the reader by cancelling and releasing the lock.
		*/ async function cleanup(cancelStream) {
            if (finished) return;
            finished = true;
            try {
                if (cancelStream) await reader.cancel?.();
            } finally{
                try {
                    reader.releaseLock();
                } catch  {}
            }
        }
        return {
            /**
			* Reads the next chunk from the stream.
			* @returns A promise resolving to the next IteratorResult.
			*/ async next () {
                if (finished) return {
                    done: true,
                    value: void 0
                };
                let result;
                try {
                    result = await reader.read();
                } catch (error) {
                    await cleanup(false);
                    throw error;
                }
                const { done, value } = result;
                if (done) {
                    await cleanup(true);
                    return {
                        done: true,
                        value: void 0
                    };
                }
                return {
                    done: false,
                    value
                };
            },
            /**
			* May be called on early exit (e.g., break from for-await) or after completion.
			* Ensures the stream is cancelled and resources are released.
			* @returns A promise resolving to a completed IteratorResult.
			*/ async return () {
                await cleanup(true);
                return {
                    done: true,
                    value: void 0
                };
            },
            /**
			* Called on early exit with error.
			* Ensures the stream is cancelled and resources are released, then rethrows the error.
			* @param err The error to throw.
			* @returns A promise that rejects with the provided error.
			*/ async throw (err) {
                await cleanup(true);
                throw err;
            }
        };
    };
    return stream;
}
//#endregion
//#region src/generate-text/is-output-chunk.ts
const isOutputChunkType = {
    file: true,
    custom: false,
    source: false,
    "text-start": false,
    "text-end": false,
    "text-delta": true,
    "reasoning-start": false,
    "reasoning-end": false,
    "reasoning-delta": true,
    "reasoning-file": true,
    "tool-input-start": false,
    "tool-input-end": false,
    "tool-input-delta": true,
    "tool-approval-request": false,
    "tool-approval-response": false,
    "tool-call": true,
    "tool-result": false,
    "tool-error": false,
    "tool-output-denied": false,
    "tool-execution-end": false,
    "model-call-start": false,
    "model-call-response-metadata": false,
    "model-call-end": false,
    error: false,
    ping: false,
    raw: false
};
function isOutputChunk(chunk) {
    if (!isOutputChunkType[chunk.type]) return false;
    switch(chunk.type){
        case "text-delta":
        case "reasoning-delta":
            return chunk.text.length > 0;
        case "tool-input-delta":
            return chunk.delta.length > 0;
        case "file":
        case "reasoning-file":
        case "tool-call":
            return true;
        default:
            return false;
    }
}
//#endregion
//#region src/agent/default-stop-condition.ts
/**
* Logs the warning for the default stopWhen condition.
*/ function logDefaultStopConditionWarning({ stepCount, provider, modelId, onWarning }) {
    createLogWarnings(onWarning)({
        provider,
        model: modelId,
        warnings: [
            {
                type: "other",
                message: `The tool loop stopped because it reached the default stopWhen condition, isStepCount(${stepCount}). To allow more steps, set stopWhen to isStepCount(...) with a higher limit or provide a custom stop condition. Learn more: https://ai-sdk.dev/docs/agents/loop-control`
            }
        ]
    });
}
/**
* Stop conditions are only evaluated when the tool loop can otherwise continue,
* so logging here avoids warning when a call finishes naturally at the limit.
*/ function createDefaultStopCondition(stepCount, onWarning) {
    return ({ steps })=>{
        if (steps.length !== stepCount) return false;
        const { provider, modelId } = steps[steps.length - 1].model;
        logDefaultStopConditionWarning({
            stepCount,
            provider,
            modelId,
            onWarning
        });
        return true;
    };
}
;
__turbopack_context__.s([
    "$",
    0,
    createToolModelOutput,
    "A",
    0,
    toolSearch,
    "At",
    0,
    RetryError,
    "B",
    0,
    setAbortTimeout,
    "Bt",
    0,
    InvalidToolApprovalSignatureError,
    "C",
    0,
    resolveToolApproval,
    "Ct",
    0,
    asVideoModelV4,
    "D",
    0,
    convertToReasoningOutputs,
    "Dt",
    0,
    createLogWarnings,
    "E",
    0,
    DefaultGenerateTextResult,
    "Et",
    0,
    asEmbeddingModelV4,
    "F",
    0,
    resolveGeneratedFileData,
    "Ft",
    0,
    NoSuchToolError,
    "G",
    0,
    addImageModelUsage,
    "H",
    0,
    getRetryDelayInMs,
    "Ht",
    0,
    InvalidArgumentError,
    "I",
    0,
    DefaultGeneratedFile,
    "It",
    0,
    NoOutputGeneratedError,
    "J",
    0,
    createNullLanguageModelUsage,
    "K",
    0,
    addLanguageModelUsage,
    "L",
    0,
    DefaultGeneratedFileWithType,
    "Lt",
    0,
    MissingToolResultsError,
    "M",
    0,
    prepareToolsForToolCallers,
    "Mt",
    0,
    InvalidDataContentError,
    "N",
    0,
    resolveToolCallerConfiguration,
    "Nt",
    0,
    UnsupportedModelVersionError,
    "O",
    0,
    validateToolContext,
    "Ot",
    0,
    logWarnings,
    "P",
    0,
    convertLanguageModelContent,
    "Pt",
    0,
    ToolCallRepairError,
    "Q",
    0,
    prepareLanguageModelCallOptions,
    "R",
    0,
    collectToolApprovals,
    "Rt",
    0,
    ToolCallNotFoundForApprovalError,
    "S",
    0,
    filterIncludedContext,
    "St",
    0,
    asProviderV4,
    "T",
    0,
    getToolCallInputSchemaInput,
    "Tt",
    0,
    asImageModelV4,
    "U",
    0,
    mergeAbortSignals,
    "V",
    0,
    prepareRetries,
    "Vt",
    0,
    InvalidToolApprovalError,
    "W",
    0,
    getOwn,
    "X",
    0,
    prepareTools,
    "Y",
    0,
    standardizePrompt,
    "Z",
    0,
    prepareToolChoice,
    "_",
    0,
    createTelemetryDispatcher,
    "_t",
    0,
    resolveRerankingModel,
    "a",
    0,
    createAsyncIterableStream,
    "at",
    0,
    convertDataContentToBase64String,
    "b",
    0,
    AI_SDK_TELEMETRY_TRACING_CHANNEL,
    "bt",
    0,
    resolveTranscriptionModel,
    "c",
    0,
    validateApprovedToolApprovals,
    "dt",
    0,
    asEvaluationModel,
    "et",
    0,
    convertToLanguageModelPrompt,
    "f",
    0,
    hashCanonical,
    "ft",
    0,
    resolveDecisionModel,
    "g",
    0,
    DefaultStepResult,
    "gt",
    0,
    resolveLanguageModel,
    "h",
    0,
    createRestrictedTelemetryDispatcher,
    "ht",
    0,
    resolveImageModel,
    "i",
    0,
    asAsyncIterableStream,
    "it",
    0,
    splitDataUrl,
    "j",
    0,
    appendToolCallerMessages,
    "jt",
    0,
    InvalidMessageRoleError,
    "k",
    0,
    createToolSearchState,
    "kt",
    0,
    notify,
    "l",
    0,
    maybeSignApproval,
    "lt",
    0,
    download,
    "m",
    0,
    isDeepEqualData,
    "mt",
    0,
    resolveExtractionModel,
    "o",
    0,
    mapWithConcurrency,
    "ot",
    0,
    convertDataContentToUint8Array,
    "p",
    0,
    toResponseMessages,
    "pt",
    0,
    resolveEmbeddingModel,
    "q",
    0,
    asLanguageModelUsage,
    "r",
    0,
    isOutputChunk,
    "rt",
    0,
    convertToLanguageModelV4FilePart,
    "s",
    0,
    prepareToolCallConcurrency,
    "st",
    0,
    mergeObjects,
    "t",
    0,
    createDefaultStopCondition,
    "ut",
    0,
    VERSION1,
    "v",
    0,
    getGlobalTelemetryIntegrations,
    "vt",
    0,
    resolveSpeechModel,
    "w",
    0,
    parseToolCall,
    "wt",
    0,
    asLanguageModelV4,
    "x",
    0,
    mergeCallbacks,
    "xt",
    0,
    resolveVideoModel,
    "y",
    0,
    registerTelemetry,
    "yt",
    0,
    resolveSpeechTranslationModel,
    "z",
    0,
    calculateTokensPerSecond,
    "zt",
    0,
    InvalidToolInputError
], 425498);
// MERGED MODULE: [project]/node_modules/ai/dist/simulate-readable-stream-Bi5kQKbv.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__122199__2 = __TURBOPACK__imported__module__122199__;
;
//#region src/util/simulate-readable-stream.ts
/**
* Creates a ReadableStream that emits the provided values with an optional delay between each value.
*
* @param options - The configuration options
* @param options.chunks - Array of values to be emitted by the stream
* @param options.initialDelayInMs - Optional initial delay in milliseconds before emitting the first value (default: 0). Can be set to `null` to skip the initial delay. The difference between `initialDelayInMs: null` and `initialDelayInMs: 0` is that `initialDelayInMs: null` will emit the values without any delay, while `initialDelayInMs: 0` will emit the values with a delay of 0 milliseconds.
* @param options.chunkDelayInMs - Optional delay in milliseconds between emitting each value (default: 0). Can be set to `null` to skip the delay. The difference between `chunkDelayInMs: null` and `chunkDelayInMs: 0` is that `chunkDelayInMs: null` will emit the values without any delay, while `chunkDelayInMs: 0` will emit the values with a delay of 0 milliseconds.
* @returns A ReadableStream that emits the provided values
*/ function simulateReadableStream({ chunks, initialDelayInMs = 0, chunkDelayInMs = 0, _internal }) {
    const delay$1 = _internal?.delay ?? __TURBOPACK__imported__module__122199__2["rw"];
    let index = 0;
    return new ReadableStream({
        async pull (controller) {
            if (index < chunks.length) {
                await delay$1(index === 0 ? initialDelayInMs : chunkDelayInMs);
                controller.enqueue(chunks[index++]);
            } else controller.close();
        }
    });
}
;
__turbopack_context__.s([
    "t",
    0,
    simulateReadableStream
], 635294);
// MERGED MODULE: [project]/node_modules/zod/v4/core/api.js [app-client] (ecmascript) <export _nonnegative as nonnegative>
;
var __TURBOPACK__imported__module__650215__1 = __TURBOPACK__imported__module__650215__;
__turbopack_context__.s([
    "f",
    ()=>__TURBOPACK__imported__module__650215__1["_nonnegative"]
], 30667);
// MERGED MODULE: [project]/node_modules/zod/v4/core/api.js [app-client] (ecmascript) <export _positive as positive>
;
var __TURBOPACK__imported__module__650215__2 = __TURBOPACK__imported__module__650215__;
__turbopack_context__.s([
    "f",
    ()=>__TURBOPACK__imported__module__650215__2["_positive"]
], 616385);
})]);