# MyAI Assistant

A small, self-hosted AI chat starter built with Node.js, Express, and the OpenAI API. The browser talks to your own server; the API key stays on the server and is never shipped to the frontend.

## Features

- Responsive chat interface
- Server-side OpenAI API integration
- Short conversation context
- Basic request validation and helpful error messages
- No frontend framework or build step required

## Requirements

- Node.js 20 or newer
- An OpenAI API key with API access and billing configured

**Note:** ChatGPT subscriptions and API billing are separate. A ChatGPT Plus or Pro subscription does not include API credits.

## Run locally

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Add your API key to `.env`:

   ```env
   OPENAI_API_KEY=your_real_key_here
   OPENAI_MODEL=gpt-4.1-mini
   PORT=3000
   ```

5. Start the server:

   ```bash
   npm start
   ```

6. Open [http://localhost:3000](http://localhost:3000).

For development with automatic server restarts, run `npm run dev`.

## Tests

Run the included tests with:

```bash
npm test
```

## Security

- Never commit `.env`.
- Never put your API key in files under `public/`.
- If a key is accidentally published, revoke it and create a new one.
- Add authentication and rate limiting before exposing this app publicly.
- Review API usage and costs in your OpenAI Platform account.

## Roadmap

- [ ] Add server-side rate limiting
- [ ] Add optional sign-in
- [ ] Add conversation export
- [ ] Add configurable assistant instructions
- [ ] Add accessibility and browser tests

## Contributing

Issues and pull requests are welcome. Please describe the problem, steps to reproduce it, and the proposed change.

## License

This project is released under the MIT License. See [LICENSE](./LICENSE).
