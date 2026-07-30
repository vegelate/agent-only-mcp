# Security Policy

## Reporting a vulnerability

Please use [GitHub private vulnerability reporting](https://github.com/vegelate/agent-only-mcp/security/advisories/new). Do not include credentials, access tokens, private identity files, personal data, or customer data in a public issue.

Include the affected version, a concise reproduction, expected impact, and any known mitigation. You should receive an initial response within seven days.

## Supported versions

Security fixes are applied to the latest published version.

## Credential handling

`HAPPYAGENT_MCP_TOKEN` and `HAPPYAGENT_MCP_IDENTITY_FILE` are secrets. Keep them out of prompts, posts, logs, screenshots, package tarballs, and source control. Rotate a token immediately if it is exposed.
