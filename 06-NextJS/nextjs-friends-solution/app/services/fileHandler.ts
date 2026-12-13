import { promises as fs } from 'fs';

// Tail of the queue of pending file operations. Each operation waits for the
// previous one, so read-modify-write sequences never interleave.
let queue: Promise<unknown> = Promise.resolve();

/**
 * Run the given function exclusively: no other call to withFileLock runs
 * until it has finished (successfully or with an error).
 * Note: this protects against concurrent requests within one Node process.
 * @param fn - The async operation, e.g. load, modify, save.
 * @returns The result of fn.
 */
export function withFileLock<R>(fn: () => Promise<R>): Promise<R> {
    const result = queue.then(fn);
    queue = result.catch(() => undefined); // keep the queue alive after errors
    return result;
}

/**
 * Load an array of objects from a JSON file.
 * @param filePath - The path to the JSON file.
 * @returns A promise that resolves to the array of objects.
 */
export async function loadArrayFromFile<T>(filePath: string): Promise<T[]> {
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data) as T[];
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            // File does not exist, return an empty array
            return [];
        } else {
            throw error;
        }
    }
}

/**
 * Save an array of objects to a JSON file.
 * @param filePath - The path to the JSON file.
 * @param array - The array of objects to save.
 * @returns A promise that resolves when the operation is complete.
 */
export async function saveArrayToFile<T>(filePath: string, array: T[]): Promise<void> {
    try {
        const data = JSON.stringify(array, null, 2); // Pretty-print the JSON
        await fs.writeFile(filePath, data, 'utf-8');
    } catch (error) {
        throw error;
    }
}