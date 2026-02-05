/**
 * Interface for SiliconFlow Flux image generation arguments
 */
export interface ImageGenerationArgs {
    /**
     * Text prompt for image generation. Please provide prompts in English for best results.
     * 一次生成1张图片，收到返回的URL后请勿反复调用工具避免浪费API额度。
     * @example "A cute catgirl maid serving tea to her master, anime style, high quality"
     */
    prompt: string;
    /**
     * The desired resolution of the generated image.
     * @enum ["1024x1024", "960x1280", "768x1024", "720x1440", "720x1280"]
     * @example "1024x1024"
     */
    resolution: "1024x1024" | "960x1280" | "768x1024" | "720x1440" | "720x1280";
    /**
     * Optional random seed for reproducible results. If not provided, a random seed will be used.
     * @minimum 0
     * @example 12345
     */
    seed?: number;
}
/**
 * Interface for storing image generation results (can remain similar)
 */
export interface ImageGeneration {
    prompt: string;
    resolution: string;
    response: any;
    imageUrl?: string;
    timestamp: string;
}
/**
 * Validates arguments for the generate_image tool using SiliconFlow Flux
 * @param {ImageGenerationArgs} args - The arguments to validate
 * @returns {boolean} - Whether the arguments are valid
 */
export declare function isValidImageGenerationArgs(args: any): args is ImageGenerationArgs;
//# sourceMappingURL=types.d.ts.map