/**
 * The string literal that represents the third state of a {@link trilean}.
 *
 * Use {@link ZTrilean.Indeterminate} to set the value and
 * {@link ZTrilean.isIndeterminate} to check for it. The conversion helpers
 * use a fallback for `null` and `undefined`.
 *
 * @example
 *
 * ```ts
 * const value: indeterminate = ZTrilean.Indeterminate;
 * ```
 */
export type indeterminate = "indeterminate";

/**
 * A three-state value that can be `true`, `false`, or {@link indeterminate}.
 */
export type trilean = boolean | indeterminate;

/**
 * Checks, converts, and formats trilean values.
 */
export abstract class ZTrilean {
  /**
   * The `"indeterminate"` value used to represent the third state.
   */
  public static readonly Indeterminate: indeterminate = "indeterminate";

  /**
   * Converts a trilean value to a string.
   *
   * @param x -
   *        The value to convert.
   * @returns
   *        `"true"`, `"false"`, or `"indeterminate"` for the corresponding state.
   */
  public static stringify(x: trilean): string {
    return String(x);
  }

  /**
   * Parses `"true"`, `"false"`, and `"indeterminate"` case-insensitively.
   *
   * Whitespace is preserved during matching.
   *
   * @param str -
   *        The text to parse, or `null` or `undefined` to use the fallback.
   * @param fallback -
   *        The value to use when the input is missing or unrecognized.
   *        Defaults to `false`.
   * @returns
   *        The matching trilean value or the fallback.
   */
  public static parse(
    str: string | null | undefined,
    fallback: trilean = false,
  ): trilean {
    if (str?.toUpperCase().localeCompare("TRUE") === 0) {
      return true;
    }

    if (str?.toUpperCase().localeCompare("FALSE") === 0) {
      return false;
    }

    if (str?.toUpperCase().localeCompare("INDETERMINATE") === 0) {
      return ZTrilean.Indeterminate;
    }

    return fallback;
  }

  /**
   * Checks whether a value is a trilean.
   *
   * @param val -
   *        The value to test.
   * @returns
   *        `true` if the value is a boolean or {@link ZTrilean.Indeterminate}.
   */
  public static is(val: any): val is trilean {
    return typeof val === "boolean" || ZTrilean.isIndeterminate(val);
  }

  /**
   * Checks whether a trilean is indeterminate.
   *
   * @param val -
   *        The trilean value to check.
   * @returns
   *        `true` if the value is {@link ZTrilean.Indeterminate}.
   */
  public static isIndeterminate(val: trilean): val is indeterminate {
    return val === ZTrilean.Indeterminate;
  }

  /**
   * Converts a value to a trilean.
   *
   * Keeps existing trilean values, parses strings with {@link ZTrilean.parse}, and
   * converts other values to booleans according to their truthiness.
   * A value of `null` or `undefined` uses the fallback.
   *
   * @param val -
   *        The value to convert.
   * @param fallback -
   *        The value to use for `null`, `undefined`, or an unrecognized string.
   *        Defaults to `false`.
   * @returns
   *        The converted trilean value or the fallback.
   */
  public static convert(val: any, fallback: trilean = false): trilean {
    if (val == null) {
      return fallback;
    }

    if (ZTrilean.is(val)) {
      return val;
    }

    if (typeof val === "string") {
      return ZTrilean.parse(val, fallback);
    }

    return !!val;
  }
}
