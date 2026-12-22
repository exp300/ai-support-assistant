# AI support assistant

A chat assistant that answers customers only from the business's own documents: prices, opening hours, delivery, booking rules. Every answer names the section it came from. If the documents have no answer, it says it will pass the question to the manager.

**Live demo:** https://exp300.pages.dev/assistant/

![Screenshot](docs/screenshot.jpg)

## How it works
- One Cloudflare Pages Function (`functions/api/ask.js`) and a static chat page. No server to maintain and no API keys in the code.
- The model is Llama 3.3 70B on Cloudflare Workers AI.
- `docs.js` holds the knowledge base. Replace it with your price list and FAQ to get an assistant for another business.
- It replies in the language of the customer's last message.

## Allergies are checked in code, not by the model
A language model can call a dish safe when it isn't. So the code reads the allergies from the guest's messages, filters the menu and gives the model a ready list of safe items. The model only writes the sentence. The tests cover this filter.

## Safety
- Only `user` and `assistant` messages are accepted, so a visitor can't add a system prompt.
- Message length and history are limited, and requests from other sites are refused.
- This is a demo with an invented café. For a real one, staff should still confirm allergies.

## Run
```bash
npm test          # no dependencies needed
npx wrangler login
npm run dev
npm run deploy
```
