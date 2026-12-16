// Paste only the public iframe src from a SociableKIT LinkedIn Profile Posts widget.
const profileFeedURL = "";
if (profileFeedURL) {
  const url = new URL(profileFeedURL);
  if (url.origin === 'https://widgets.sociablekit.com') {
    const frame = document.createElement('iframe');
    frame.title = 'LinkedIn updates by Avijit Chakrobarty';
    frame.referrerPolicy = 'no-referrer';
    frame.src = url.href;
    frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
    const section = document.querySelector('#updates');
    const heading = document.createElement('h2');
    heading.textContent = 'Recent activity';
    section.prepend(heading, frame);
  }
}
