# OpenAI-Compatible Node Starter

<!-- originstart-community-credit:start -->
## Join the community · Claim $5 in GPT API credit

[<img src="assets/community-gpt-credit.png" alt="Join the OriginStart community and claim $5 in GPT API credit" width="320">](https://originstartai.com/community?utm_source=github&utm_medium=repo&utm_campaign=community_gpt_credit_20261205&utm_content=openai-compatible-node-starter_readme)

**[Join Discord or Telegram and claim your code](https://originstartai.com/community?utm_source=github&utm_medium=repo&utm_campaign=community_gpt_credit_20261205&utm_content=openai-compatible-node-starter_readme)** · [How claiming works](docs/community-gpt-api-credit.md)

Join one official community, request your personal code, then sign in to OriginStart and redeem it. One claim per OriginStart account across Discord and Telegram. The $5 API usage credit is valid for 30 days after redemption; it is not cash or a ChatGPT subscription.

Install the documented dependencies and keep your API key server-side. Run the existing Node.js starter.
<!-- originstart-community-credit:end -->

Minimal Node.js starter for running a first OpenAI-compatible API call with OriginStartAI.

Use this repo when you want to confirm your API key, base URL, model name, and response shape before moving a prompt into a production workflow.

## Fast Path

1. Create an account:
   https://originstartai.com?utm_source=github&utm_medium=repo&utm_campaign=github_secondary_repos&utm_content=openai-compatible-node-starter
2. Get an API key from the console.
3. Copy `.env.example` to `.env`.
4. Set `ORIGINSTARTAI_API_KEY`, `ORIGINSTARTAI_BASE_URL`, and `ORIGINSTARTAI_MODEL`.
5. Run the first call.


## Install

```bash
npm install
```

## First Call

```bash
npm start
```

## Environment

```bash
ORIGINSTARTAI_API_KEY=your_api_key_here
ORIGINSTARTAI_BASE_URL=https://your-api-base-url/v1
ORIGINSTARTAI_MODEL=your_enabled_model
```

## Common Errors

- `401 Unauthorized`: check your API key.
- `model not found`: check that the model is enabled for your account.
- `insufficient credits`: recharge in the console before more tests.
- `timeout`: retry with a smaller prompt and explicit timeout handling.

## Related

- Python starter: https://github.com/OriginStartAI/openai-compatible-python-starter
- Main examples repo: https://github.com/OriginStartAI/openai-compatible-api-examples
- Dev.to guide: https://dev.to/originstartai/how-to-run-your-first-openai-compatible-api-call-with-curl-python-and-nodejs-2mgi
