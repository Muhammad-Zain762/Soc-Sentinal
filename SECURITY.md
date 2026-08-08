# Security Policy

## Overview

SOC Sentinel is a security-focused application.

Security vulnerabilities should be reported responsibly and should
not be publicly disclosed before the project maintainers have had
an opportunity to investigate and address the issue.

---

## Supported Versions

Security fixes are primarily provided for the current development
version.

| Version | Supported |
|---------|-----------|
| Latest | Yes |
| Older versions | Limited |

---

## Reporting a Vulnerability

If you discover a potential security vulnerability, do not create
a public GitHub issue containing sensitive technical details.

Instead, contact the project maintainer privately.

Include as much of the following information as possible:

- Vulnerability description.
- Affected component.
- Steps to reproduce.
- Expected behavior.
- Actual behavior.
- Potential security impact.
- Proof of concept, if appropriate.
- Suggested mitigation, if available.

Do not include real credentials, private keys, personal information,
or data belonging to third parties.

---

## Responsible Disclosure

Please allow reasonable time for the vulnerability to be:

1. Confirmed.
2. Investigated.
3. Fixed or mitigated.
4. Prepared for responsible disclosure.

Public disclosure should be coordinated with the project maintainers.

---

## Security Testing

Only test SOC Sentinel against systems and environments for which you
have explicit authorization.

Do not use the project to:

- Access unauthorized systems.
- Steal credentials.
- Deploy malware.
- Conduct unauthorized scans.
- Disrupt services.
- Access private data.

---

## Secrets

Never commit secrets to the repository.

Examples include:

- Passwords.
- API keys.
- JWT secrets.
- Database credentials.
- Private keys.
- Cloud credentials.
- Production environment variables.

Use environment variables and local `.env` files instead.

---

## Dependency Security

Dependencies should be kept reasonably up to date.

Security-sensitive dependency updates should be reviewed carefully
before being introduced into the project.

---

## Application Security

The application should maintain:

- Authentication on protected endpoints.
- Input validation.
- Secure password handling.
- Proper authorization checks.
- Safe error responses.
- Secure secret management.
- Appropriate logging.
- Protection against common web application vulnerabilities.