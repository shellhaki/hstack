---
name: hstack-forms
description: "Forms and recovery. Use for /hstack-forms or form, validation message, checkout, onboarding, sign up, input field, wizard."
metadata:
  version: "1.0.0"
---

# Forms and recovery

Write the allowed transitions first. For submit → pending → success, invalid, conflict or unknown outcome, state what remains editable, where focus goes and how to recover.

1. Start with visible labels and instructions, group related controls, preserve leading zeros in identifiers, choose input mode and autocomplete by meaning. Allow paste and password managers.
2. Validate on the server. Map errors to stable fields, associate the message programmatically, preserve safe values and explain the repair. For several errors focus a linked summary matching inline messages. Never persist sensitive fields in URLs or logs.
3. Guard double submit and stale responses. A timeout after sending payment can mean success. Reconcile by operation ID before resubmitting. Give pending and success feedback that assistive technology can perceive.
4. Exercise keyboard submit, delayed validation after the user edits again, server rejection, back navigation, interrupted connection and successful retry. Verify one intended effect and no lost draft.

## References

- <https://design-system.service.gov.uk/components/error-summary/>
- <https://www.w3.org/WAI/tutorials/forms/>
