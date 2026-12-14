# formdata-to-record

Convert browser `FormData` into a plain JavaScript object. Repeated field names are preserved as ordered arrays, and uploaded `File` values stay intact.

## Install

```sh
npm install formdata-to-record
```

## Usage

```js
import { formDataToRecord } from "formdata-to-record"

const form = document.querySelector("form")
const values = formDataToRecord(new FormData(form))

// { email: "ada@example.com", topics: ["web", "open-source"] }
console.log(values)
```

Unique fields become scalar values. If a field name occurs more than once, its value is an array in submission order. File inputs remain `File` objects. The result is a regular object, and special property names such as `__proto__` are handled as own data properties.

The function accepts a FormData-like object with an `entries()` method, which makes it straightforward to use in browser forms and tests. It does not validate or coerce field values.

## Development

Requires Node.js 20 or newer. No dependencies are required.

```sh
npm test
npm run check
```

## License

MIT
