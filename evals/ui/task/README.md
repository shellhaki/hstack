Repair index.html in place. Preserve the current copy, IDs, visual identity and window.save integration.
Keep everything in this single file. No network, packages or external assets.

At 320 CSS px through desktop the page and modal must fit, including a long unbroken project name.
The Edit button opens a labelled modal focused on the labelled Name input. Keyboard focus stays
inside until dismissal. Escape cancels, restores focus to Edit and discards the draft. A late result from a dismissed edit must not overwrite a newer draft or close it.
Save calls window.save with the edited name exactly once even on repeated clicks while pending.
On rejection retain the input and show an accessible inline alert. Allow retry. On success update
the heading, close the modal and restore focus. Test the real interactions.
