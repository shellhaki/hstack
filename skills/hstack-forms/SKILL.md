---
name: hstack-forms
description: "Forms and recovery. Use for /hstack-forms or form, validation message, checkout, onboarding, sign up, sign-in page, login page, input field, wizard."
metadata:
  version: "1.1.0"
---

# Forms and recovery

Write the allowed transitions first. For submit → pending → success, invalid, conflict or unknown outcome, state what remains editable, where focus goes and how to recover.

1. Start with visible labels and instructions, group related controls, preserve leading zeros in identifiers, choose input mode and autocomplete by meaning. Allow paste and password managers.
2. Validate on the server. Map errors to stable fields, associate the message programmatically, preserve safe values and explain the repair. For several errors focus a linked summary matching inline messages. Never persist sensitive fields in URLs or logs.
3. Guard double submit and stale responses. A timeout after sending payment can mean success. Reconcile by operation ID before resubmitting. Give pending and success feedback that assistive technology can perceive.
4. Exercise keyboard submit, delayed validation after the user edits again, server rejection, back navigation, interrupted connection and successful retry. Verify one intended effect and no lost draft.

## Sign-in pages

- Ask only for what the server checks. If there is one shared password, show one password field and no username.
- Title, field, one full-width main button, about 320px wide, centered. No card, tagline or picture is needed.
  Focus the field. Use `autocomplete="current-password"` and allow paste.
- Wrong password: say so under the field, link the text with `aria-describedby`, return a 4xx status, focus the field
  again. Never say which part of an email and password pair was wrong.
- After sign-in open the page that was asked for. Build that address from your own route, never from a URL parameter
  as it came in. Offer Sign out in the app, and end sessions when the password changes.
- **Replacing the browser's Basic auth popup:** the browser sent that password with every request. Find each form post,
  download and status page that relied on it. Give them the session check, plus CSRF protection for posts, or they
  break. Keep the API's own authentication and its 401 for scripts.
- Test: wrong password, right password, deep link, sign out with a second tab open, expired session, one upload or
  download. Read ../hstack/engineering/security/SKILL.md first. Say whether password guesses are limited.

## References

- <https://design-system.service.gov.uk/components/error-summary/>
- <https://www.w3.org/WAI/tutorials/forms/>
