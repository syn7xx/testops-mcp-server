# Security policy

## Reporting a vulnerability

Please report security issues privately through
[GitHub's private vulnerability reporting](https://github.com/syn7xx/testops-mcp-server/security/advisories/new),
not in a public issue. Include steps to reproduce and the version you tested.

You can expect an acknowledgement within a few days. Once a fix is ready, it ships in a release and the advisory is
published with credit to you, unless you prefer otherwise.

## Scope

The server runs on the user's machine, reads a TestOps URL and an access token, and calls the TestOps API on the
user's behalf. Areas where a flaw would matter most:

- **Credential handling.** The token comes from the command line or environment and must never be written to a file,
  logged to stderr, echoed into an MCP response, or included in a URL that could end up in an error message.
- **Request targets.** Every request must go to the configured TestOps base URL. A way to make the server call
  another host — through a crafted argument, a redirect, or a path taken from tool input — is a vulnerability.
- **Tool inputs.** Tool arguments are model-controlled. A way to reach files outside the project, run a command, or
  read the local environment through an argument is a vulnerability.
- **Dependency compromise.** This is why `npm audit` and the weekly AppSec workflow gate high-severity issues.

A bug that only breaks the server for its own user, with no secret or host escape, is a regular bug: please open a
normal issue.

## Supported versions

Security fixes go into the latest release.
