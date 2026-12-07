/**
 * A value together with where it came from.
 *
 * Every number Cairn shows must trace back to a source file or a user setting.
 * Wrap such values in `Sourced` so the source travels with the value through
 * calculations, onto the screen and into exports.
 */
export interface Sourced<T> {
  /** The value itself. */
  readonly value: T;
  /**
   * Where the value came from, in plain words a user can check, for example
   * "Station A12/IMG_0001.JPG, EXIF DateTimeOriginal" or "Setting: independence interval".
   */
  readonly source: string;
  /**
   * Anything the user should know before relying on the value, for example
   * "Camera clock corrected by +1 h 02 min". Left out when there is nothing to say.
   */
  readonly caveat?: string;
}

/**
 * Makes a `Sourced` value. Refuses an empty source, because a value with no
 * source can't be checked.
 */
export function sourced<T>(value: T, source: string, caveat?: string): Sourced<T> {
  const trimmedSource = source.trim();
  if (trimmedSource === '') {
    throw new Error('A sourced value needs a source: say where the value came from.');
  }
  const trimmedCaveat = caveat?.trim();
  return Object.freeze(
    trimmedCaveat
      ? { value, source: trimmedSource, caveat: trimmedCaveat }
      : { value, source: trimmedSource },
  );
}
