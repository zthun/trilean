# Trilean

Trilean provides a single value for three-state logic in JavaScript and
TypeScript. A trilean can be `true`, `false`, or `ZTrilean.Indeterminate`.

One day, I wanted to play around with writing a colorful checkbox component. An
HTML checkbox has an
[indeterminate](https://www.w3schools.com/jsref/prop_checkbox_indeterminate.asp)
property. It is set through JavaScript and can be `true` at the same time as
`checked`. I wanted one value to represent checked, unchecked, or indeterminate,
so I created this library for
[three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic).

## Packages

| Package                                          | Description                                            |
| ------------------------------------------------ | ------------------------------------------------------ |
| [`@zthun/trilean`](./packages/trilean/README.md) | Defines trilean types and provides conversion helpers. |

## Development

Run these commands from the repository root to install dependencies and build
the package after validation.

```sh
yarn install
yarn make
```

`yarn make` cleans generated files, runs linting and type checks, runs tests
with coverage, and builds the package.

## License

Licensed under the [MIT License](./LICENSE).
