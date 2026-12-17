export type ChartKitErrorArgs = {
    code?: number | string;
    originalError?: Error;
    message?: string;
    /** Key of the message in a translation keyset, so the message can be translated later. */
    messageKey?: string;
    /** Parameters of the message referenced by `messageKey`. */
    messageParams?: Record<string, unknown>;
};

export const CHARTKIT_ERROR_CODE = {
    NO_DATA: 'ERR.CK.NO_DATA',
    INVALID_DATA: 'ERR.CK.INVALID_DATA',
    UNKNOWN: 'ERR.CK.UNKNOWN_ERROR',
    UNKNOWN_PLUGIN: 'ERR.CK.UNKNOWN_PLUGIN',
    TOO_MANY_LINES: 'ERR.CK.TOO_MANY_LINES',
};

export class ChartKitError extends Error {
    readonly code: number | string;
    readonly isCustomError = true;
    readonly messageKey?: string;
    readonly messageParams?: Record<string, unknown>;

    constructor({
        originalError,
        message,
        code = CHARTKIT_ERROR_CODE.UNKNOWN,
        messageKey,
        messageParams,
    }: ChartKitErrorArgs = {}) {
        super(message);

        this.code = code;
        this.messageKey = messageKey;
        this.messageParams = messageParams;

        if (originalError) {
            this.name = originalError.name;
            this.stack = originalError.stack;
        }
    }
}

export const isChartKitError = (error: unknown): error is ChartKitError => {
    return error instanceof Error && 'isCustomError' in error;
};
