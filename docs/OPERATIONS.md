# Operational release procedure

The source can be reviewed without accounts or credentials. Do not enable public collection until the real backend services and business notices are ready.

1. Confirm the production HTTPS origin and verified contact channels. Set `SITE_URL`, `CONTACT_EMAIL` and `CONTACT_PHONE` appropriately. Leave unknown values empty.
2. Review the privacy notice with the company: identify the responsible contact, retention period, processors, hosting location and deletion process. Confirm rights to the retained logo and images.
3. Choose storage and distributed rate-limit infrastructure. Implement and independently validate the HTTPS contracts in `INTEGRATION.md`. Restrict credentials to writes/limit checks; never expose a public read endpoint for submissions.
4. On staging, send test enquiries and consultation requests. Verify the actual durable record and normalized fields, then resend the identical request and verify that only one record exists.
5. Exceed the configured limit from independent requests and verify shared enforcement across server instances. Confirm errors remain generic when the limiter or store is unavailable.
6. Configure the optional notification queue with a verified sender and actual company recipient. Verify queued and delivered states separately. Disconnect notifications, submit a request, verify it remains stored, then exercise the operator retry/reconciliation process.
7. Publish programme intake details only after business approval. Update `applicationStatus` and confirmed dates, duration, fees and format in canonical content; rebuild and test application selection and server validation.
8. Add approved articles/events to the content arrays with explicit publication status. Rebuild to update generated routes and sitemap. Registration capacity is blocked until a transactional capacity integration is implemented.
9. Keep newsletter disabled until verification, unsubscribe and suppression lifecycle has a real provider implementation.
10. Run the complete checks from README, review generated pages at all specified widths, verify metadata against the actual domain and confirm the Vercel project uses Node 24.x. Deploy only after authorization, then repeat live HTTP, form, metadata and accessibility checks.

## Monitoring and recovery

Monitor availability, 4xx/5xx rates and storage/notification failures using provider metadata. Do not log names, emails, message bodies, tokens or other private form values. A successful storage acknowledgement is distinct from notification delivery. Review unnotified records and retry through the provider’s idempotent queue.

If collection fails, preserve the unavailable responses and investigate the provider; do not add temporary success, localStorage or file-based fallbacks. Rotate compromised credentials, disable affected integrations and follow the company’s incident process. Keep backup/restore and data-deletion procedures with the chosen storage provider.

## Release evidence to retain

Store CI job results, dependency audit output, production build output, browser test results, approved business content/version and staging record IDs (without private payloads). Deployment is complete only after a real deployment and independent verification of the live domain. Local test success alone is not external deployment evidence.
