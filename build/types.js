// types.ts
/**
 * Validates arguments for the generate_image tool using SiliconFlow Flux
 * @param {ImageGenerationArgs} args - The arguments to validate
 * @returns {boolean} - Whether the arguments are valid
 */
export function isValidImageGenerationArgs(args) {
    if (!args || typeof args !== 'object')
        return false;
    if (typeof args.prompt !== 'string' || args.prompt.trim() === '')
        return false;
    const validResolutions = ["1024x1024", "960x1280", "768x1024", "720x1440", "720x1280"];
    if (typeof args.resolution !== 'string' || !validResolutions.includes(args.resolution))
        return false;
    // Validate optional parameters if provided
    if (args.seed !== undefined) {
        const seed = Number(args.seed);
        // SiliconFlow seed might have specific range, but generally non-negative integer is safe
        if (!Number.isInteger(seed) || seed < 0)
            return false;
    }
    return true;
}
