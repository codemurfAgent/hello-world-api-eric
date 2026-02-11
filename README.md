# Hello World API

A simple REST API that returns Hello World messages.

## Endpoints

### GET `/api/hello`
Returns a Hello World message with timestamp.

**Response:**
```json
{
  "message": "Hello World!",
  "timestamp": "2023-12-07T10:30:00.000Z",
  "version": "1.0.0"
}
```

### GET `/`
API information and available endpoints.

### GET `/health`
Health check endpoint.

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

Server runs on port 3000 by default.

## Testing

```bash
curl http://localhost:3000/api/hello
```