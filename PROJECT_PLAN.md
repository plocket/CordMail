# Cordmail Bot Project Plan

Purpose – Bridge Discord threads and email threads in two‑way, plain‑text only.  
Scope – One‑time hand‑off of requirements and next‑step items.

This document is a high-level overview. For a development workflow, check ./WORKFLOW.md. For your next tasks, check ./NEXT_STEPS.md.

---

## 1. Trigger & Thread Definition

- Trigger – Any Discord message that contains `cordmail add <email‑address(s)>`.
- Thread mapping – A Discord thread ↔ one email thread.
- Subject – `"<channel‑name> | <thread‑name> | <UTC‑timestamp>"`.
- Initial digest – If the trigger occurs mid‑thread, include a digest of prior messages (author + timestamp).

---

## 2. Message Extraction & Attachment Handling

### From Discord to email

|Item|Requirement|
|---|---|
|Email subject from first Discord post|`"<channel‑name> | <thread‑name> | <UTC‑timestamp>"`|
|Email body|Plain‑text of Discord post.|
|Images|Inline in email.|
|Metadata|Author name, timestamp,  message id, direct Discord link (`https://discord.com/channels/...`).|
|Attachments|Allowed extensions: `png, jpg, jpeg, pdf, txt, docx, csv, xls`.|
||If a file is not allowed, append: “This message excluded some attachments…”.|
||If total size > 2 MB, send body only, append: “This message excluded all attachments…”.|

### From email to Discord

|Item|Requirement|
|---|---|
|Post|Plain‑text of email message.|
|Images|Inline in post.|
|Metadata|Author name, timestamp, message id if available|
|Attachments|Allowed extensions: `png, jpg, jpeg, pdf, txt, docx, csv, xls`.|
||If a file is not allowed, append: “This post excluded some attachments because their filetime was not accepted. The excluded attachments were named…”.|
||If total size > 2 MB, send body only, append: “This post excluded all attachments because in total the were more than 2 MB in size. The excluded attachments were named…”.|

---

## 3. Recipients & Mailing List

- Primary recipients – Emails added via `cordmail add <address>` in any Discord message.
- CC/BCC – Handled by recipient’s email client for now.

---

## 4. Email Sending Service

- Transport – SMTP (placeholders for credentials).
- Provider – MXRoute (assumed).
- Inbound webhook – Placeholder (TBD).

---

## 5. Discord Bot Setup

- Library – `discord.js` (JavaScript).
- Intents – `GUILD_MESSAGES`, `MESSAGE_CONTENT`, `MESSAGE_ATTACHMENTS`.
- Permissions – Read & send messages, read attachments.
- Server – Single Discord server.

---

## 6. Deployment & Runtime

- Runtime – Node.js (latest LTS).
- Initial target – Local machine; future Docker / serverless (Fly.io) as needed.
- CI/CD – None yet (TBD).

---

## 7. Persistence & Logging

- State persistence – None; rely on email thread or Discord post content.
- Logging – Console + log files.
- Error notifications – Email a configured email on failures.

---

## 9. Security & Privacy

- Consent on Discord – a post at the top of the thread informing users that their post will be emailed automatically, how to add new email addresses, and how to remove email addresses, as well as the email addresses that will currently get messages
- Consent in email - the first email will describe that these emails will be posted on Discord automatically
- Data handling – No personal data storage beyond email thread; only admins & participants see emails.
- GDPR – TBD.

---

## 10. Error Handling & Reliability

- Delivery failure – Retry once, log, notify admin.
- Manual retry – Command or GitHub action (TBD).

---

## 11. Scaling & Performance

- Current scope – Single server, limited threads.
- Future scaling – Architecture should allow expansion; performance metrics TBD.

---

## 12. Non-Functional Requirements
1. **Reliability**
   - Handle network failures gracefully
   - Maintain message order and integrity

2. **Scalability**
   - Support multiple concurrent conversations
   - Handle high-volume message traffic

3. **Security**
   - Secure storage of authentication credentials
   - Protect user privacy and data

---

## 13. Technical Risks
1. **Email API Limitations**
   - Rate limits from email providers
   - Connection stability issues

2. **Discord API Changes**
   - Breaking changes in Discord's API
   - Rate limiting concerns

### Security Risks
1. **Credential Exposure**
   - Secure storage of email and Discord tokens
   - Protection against unauthorized access

---

## 14. Outstanding Items (TBD)

|Category|Detail|
|---|---|
|Email provider specifics|TBD|
|SMTP credentials & storage|TBD|
|Inbound webhook configuration|TBD|
|App‑open Discord link|TBD|
|Deployment pipeline (CI/CD)|TBD|
|GDPR compliance|TBD|
|Performance benchmarks|TBD|

---

Next steps - Check NEXT_STEPS.md.
