# Inkyard | Workshop booking

[Open live demo](https://teaguedev.github.io/inkyard/) · [Download the demo](https://github.com/TeagueDev/inkyard/archive/refs/heads/main.zip) · Extract the ZIP and open **index.html** in your browser.

A responsive reservation demo for a fictional print studio. Open index.html locally. No build, account or external service required.

![Workshop picker](cover.png)

Choose one of three printmaking classes, then a date, start time and party size. Full sessions are disabled. The total updates as you change the party size. Confirm with a sample first name, reload to see the reservation, then cancel to start again.

The demo uses simulated availability over the next five days, browser-local time and one reservation in local storage. There is no payment, email or shared inventory. A production booking system would need server-side capacity checks and reservation expiry.

## Checks

With Node 24 and Edge on Windows or Chrome on Linux, run `npm ci` and `npm run ci`. The browser test covers booking, reload, cancellation, changing workshops and narrow layout.

![Confirmation](confirmed.png)

GitHub Actions runs CI on pull requests. Automatic merging is disabled by default.
