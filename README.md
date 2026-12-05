# Split-Bill API

A small Express API that splits a bill, including a tip, among a group of people. It calculates amounts in integer cents and distributes any leftover cents so the shares add up to the exact total.

## Requirements

- Node.js 20 or newer

## Setup

Install the dependencies:

```bash
npm install
```

Start the API:

```bash
npm start
```

The server runs at `http://localhost:3000` by default. Set the `PORT` environment variable to use another port.

## Tests

Run the unit and integration tests with:

```bash
npm test
```

The tests cover bill splitting, tips, cent rounding, and the `POST /split` endpoint, including invalid input.

## Endpoint

### `POST /split`

Send a JSON request with the bill total, number of people, and tip percentage.

**Request**

```http
POST /split
Content-Type: application/json
```

```json
{
  "total": 100,
  "people": 3,
  "tipPercent": 0
}
```

**Successful response — 200 OK**

```json
{
  "amounts": [33.34, 33.33, 33.33]
}
```

Each value in `amounts` is the amount one person pays, in the same currency units as `total`.

**Invalid request — 400 Bad Request**

For example, if `people` is not a positive integer:

```json
{
  "error": "Number of people must be a positive integer."
}
```

Other validation errors return an `error` message in the same JSON format.

### Validation rules

| Field | Rule |
| --- | --- |
| `total` | Must be a finite number greater than 0. |
| `people` | Must be a positive integer. |
| `tipPercent` | Must be a finite number greater than or equal to 0. |

### Rounding

The bill is converted to cents first, then the tip is rounded to the nearest cent before it is added to the bill and split. When the total cents do not divide evenly, leftover cents are added one at a time starting with the first person.

## Try it with curl

With the server running, send:

```bash
curl -X POST http://localhost:3000/split \
  -H "Content-Type: application/json" \
  -d '{"total":100,"people":3,"tipPercent":0}'
```

The response should be:

```json
{"amounts":[33.34,33.33,33.33]}
```
