# API Setup Guide — Microsoft Azure Translator

This guide walks you through creating and configuring a Microsoft Azure Translator resource so LingoFlow can use the Azure Translator API as its primary translation engine.

> **Good to know**: LingoFlow works without Azure credentials. If `AZURE_TRANSLATOR_KEY` is not set, the app automatically falls back to its built-in AI translation engine. Azure is recommended for higher accuracy and native language detection, but it is not required.

---

## What You Need

- A Microsoft account (Outlook, Hotmail, Xbox, etc.)
- An Azure subscription (the free tier works fine)
- Approximately 10 minutes

---

## Step 1: Create an Azure Account (If You Don't Have One)

1. Go to [https://azure.microsoft.com/en-us/free/](https://azure.microsoft.com/en-us/free/)
2. Click **Start free**
3. Sign in with your Microsoft account (or create one)
4. Complete the registration — you will need to provide a credit card for identity verification, but **you will not be charged** unless you explicitly upgrade to a paid plan

> The Azure free account includes $200 in credits and 12 months of popular free services. The Translator free tier (F0) does not consume these credits.

---

## Step 2: Create a Translator Resource

1. Sign in to the [Azure Portal](https://portal.azure.com/)
2. Click **Create a resource** (the `+` icon in the left sidebar)
3. Search for **"Translator"** in the marketplace search bar
4. Select **Translator** from Microsoft and click **Create**

---

## Step 3: Configure the Translator Resource

Fill in the creation form:

| Field | What to Enter |
|-------|---------------|
| **Subscription** | Your Azure subscription (usually "Free Trial" or "Pay-As-You-Go") |
| **Resource group** | Create new → name it `lingoflow-rg` (or any name you prefer) |
| **Resource region** | Choose the region closest to you (e.g., `East US`, `West Europe`, `Southeast Asia`) |
| **Name** | A unique name for your resource (e.g., `lingoflow-translator`) |
| **Pricing tier** | **Free F0** (2 million characters per month) |
| **Legal terms** | Check the box to agree |

Click **Review + create**, then **Create**.

Deployment takes 1–2 minutes.

---

## Step 4: Get Your API Key and Region

1. Go to your newly created Translator resource in the Azure Portal
2. In the left sidebar, under **Resource Management**, click **Keys and Endpoint**
3. You will see:
   - **Key 1** — a 32-character hexadecimal string
   - **Key 2** — a backup key (either key works)
   - **Location/Region** — the region code (e.g., `eastus`)
   - **Text Translation** endpoint URL

4. Copy **Key 1** — this is your `AZURE_TRANSLATOR_KEY`

5. Note the **Location/Region** — this is your `AZURE_TRANSLATOR_REGION`

6. Note the **endpoint URL** — this is your `AZURE_TRANSLATOR_ENDPOINT` (usually `https://api.cognitive.microsofttranslator.com`)

---

## Step 5: Configure LingoFlow

Open your `.env` file (create it from the template if you haven't already):

```bash
cp .env.example .env
```

Fill in the values:

```env
AZURE_TRANSLATOR_KEY=abc123def456abc789def012abc345de
AZURE_TRANSLATOR_REGION=eastus
AZURE_TRANSLATOR_ENDPOINT=https://api.cognitive.microsofttranslator.com
```

> **Important**: Never commit your `.env` file to Git. It is already listed in `.gitignore`.

---

## Step 6: Verify the Configuration

1. Start the development server:

   ```bash
   bun run dev
   ```

2. Open http://localhost:3000
3. Type some text and click **Translate**
4. After translation, the toast notification should say **"Translated using Microsoft Translator"** — confirming the Azure API is being used
5. If it says **"Translated using AI Engine"** instead, check that your API key is correctly set in `.env` and restart the server

---

## Troubleshooting

### "Translation failed: Azure Translator API error (401): Access denied"

- Your API key is incorrect or expired
- Copy the key again from the Azure Portal → Keys and Endpoint
- Make sure there are no trailing spaces or line breaks in the `.env` value

### "Translation failed: Azure Translator API error (403): Forbidden"

- Your subscription may be disabled or the free tier quota may be exceeded
- Check your Azure Portal → Translator resource → Overview → Usage
- The free tier allows 2 million characters per month

### "Translation failed: Azure Translator API error (404): Resource not found"

- Your `AZURE_TRANSLATOR_REGION` does not match the region where your resource was created
- Verify the region in Azure Portal → Keys and Endpoint → Location/Region

### The app says "Translated using AI Engine" even though I set the key

- Make sure the `.env` file is in the project root directory
- Restart the development server after changing `.env` values
- The key name must be exactly `AZURE_TRANSLATOR_KEY` (no typos, no quotes around the value)

### "The resource could not be found in the specified region"

- Your `AZURE_TRANSLATOR_REGION` value may be incorrect
- Check the exact region code in Azure Portal → Keys and Endpoint
- Common region codes: `eastus`, `westus2`, `westeurope`, `southeastasia`, `centralindia`, `japaneast`

---

## Pricing Reference

| Tier | Price | Characters/Month | Best For |
|------|-------|-----------------|----------|
| **Free (F0)** | $0 | 2 million | Development, internship, testing |
| **Standard (S1)** | $10 per million chars | Unlimited | Production applications |

The free tier is more than sufficient for an internship submission. 2 million characters translates to roughly 350,000–500,000 words, which is equivalent to several full-length novels.

---

## Security Best Practices

- **Never commit** your API key to Git — it is listed in `.gitignore`
- **Regenerate your key** if you accidentally expose it (Azure Portal → Keys and Endpoint → Regenerate)
- **Use Key 2** as a backup — you can rotate keys without downtime by swapping Key 1 and Key 2
- **Restrict access** in Azure Portal → Networking if you want to limit API calls to specific IP ranges (not necessary for local development)
- **Monitor usage** in Azure Portal → Translator resource → Metrics to detect unexpected spikes

---

## Further Reading

- [Azure Translator API v3 Documentation](https://learn.microsoft.com/en-us/azure/ai-services/translator/reference/v3-0-reference)
- [Azure Translator Language Support](https://learn.microsoft.com/en-us/azure/ai-services/translator/language-support)
- [Azure Free Account FAQ](https://azure.microsoft.com/en-us/free/free-account-faq/)
