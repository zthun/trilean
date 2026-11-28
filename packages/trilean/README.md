# Trilean

Use `@zthun/trilean` to model three-state values, such as a checkbox that can be
checked, unchecked, or indeterminate. The three values are `true`, `false`, and
`ZTrilean.Indeterminate`, whose value is the string `"indeterminate"`.

The package supports ES modules and CommonJS and includes TypeScript
declarations. It has no runtime or peer dependencies.

## Installation

```sh
# npm
npm install @zthun/trilean

# Yarn
yarn add @zthun/trilean
```

## Usage

```ts
import { ZTrilean, type trilean } from "@zthun/trilean";

const checked: trilean = true;
const unchecked: trilean = false;
const indeterminate: trilean = ZTrilean.Indeterminate;

// Returns 'true'
ZTrilean.stringify(checked);
// Returns 'false'
ZTrilean.stringify(unchecked);
// Returns 'indeterminate'
ZTrilean.stringify(indeterminate);

// Returns true
ZTrilean.parse("true");
// Returns false
ZTrilean.parse("false");
// Returns ZTrilean.Indeterminate
ZTrilean.parse("indeterminate");
// Returns false
ZTrilean.parse(null);
// Returns the fallback value, true
ZTrilean.parse("not-a-trilean", true);

// Returns true
ZTrilean.is(true);
// Returns true
ZTrilean.is(false);
// Returns true
ZTrilean.is(ZTrilean.Indeterminate);
// Returns false
ZTrilean.is("string is not a trilean");
// Returns true and narrows the type to indeterminate
ZTrilean.isIndeterminate(ZTrilean.Indeterminate);

// Convert values to trilean types.
ZTrilean.convert(1); // true
ZTrilean.convert(0); // false
ZTrilean.convert("TRUE"); // true
ZTrilean.convert("A truthy value"); // false (the default fallback)
ZTrilean.convert("A truthy value", true); // true (the supplied fallback)
ZTrilean.convert(null, ZTrilean.Indeterminate); // ZTrilean.Indeterminate
ZTrilean.convert(ZTrilean.Indeterminate); // ZTrilean.Indeterminate
```

`ZTrilean.parse` accepts `"true"`, `"false"`, and `"indeterminate"` without
regard to case. It does not trim whitespace. Unrecognized strings, `null`, and
`undefined` return the supplied fallback, which defaults to `false`.

`ZTrilean.convert` preserves trilean values, parses strings with
`ZTrilean.parse`, and returns the fallback for `null` or `undefined`. All other
values are converted to booleans according to their truthiness.

`ZTrilean.is` and `ZTrilean.isIndeterminate` are TypeScript type guards. Use
`ZTrilean.is` to check whether an unknown value is a trilean, and
`ZTrilean.isIndeterminate` to check whether a trilean is indeterminate.

## Exports

| Export          | Kind       | Description                                                         |
| --------------- | ---------- | ------------------------------------------------------------------- |
| `ZTrilean`      | Class      | Provides the indeterminate value and static helpers.                |
| `trilean`       | Type alias | A boolean or the indeterminate value.                               |
| `indeterminate` | Type alias | The string literal `"indeterminate"`.                               |
| `ZIntrinsic`    | Type alias | A union of JavaScript type labels and the custom `"trilean"` label. |
