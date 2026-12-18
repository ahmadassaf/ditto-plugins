type Plugin = (...args: any[]) => unknown;

declare const plugins: Readonly<Record<string, Plugin> & {
    generateCleanId(...values: unknown[]): string | null;
    generateFacebookImageLink(id: unknown): string | null;
    generateIdForLinks(source: unknown, service?: string): string | null;
    generateIdFromLanguageCode(languageCode: unknown): string | null;
    getLanguageFromCode(code: unknown): string | null;
}>;

export = plugins;
