**Effective date:** 1 December 2026<br>
**Applies to:** the Talkeasy Android app (`com.talkeasy.app`), version 0.1.0

Talkeasy is built so that what you say stays on your phone. This policy explains, in plain words, what the app uses, what stays on your phone, and the few things that leave it.

## Who we are

Talkeasy is made by [COMPANY LEGAL NAME], [REGISTERED ADDRESS], Germany ("we", "us"). We are responsible for the app under the EU General Data Protection Regulation (GDPR).

Questions about privacy: [hello@talkeasy.tech](mailto:hello@talkeasy.tech)

## The short version

- You don't need an account. We don't ask for your name, email or phone number.
- The app has no ads, no analytics and no tracking.
- Your voice, your contacts and your history are handled on your phone.
- We don't sell or share your data with anyone.
- Only two things can reach the internet: the one-time download of the app's AI model, and in some cases the phone's own speech recognition service (explained below).

## What the app uses, and why

### Microphone

- **"Hey Talkeasy" wake word.** When listening is on, the app listens for the wake word on your phone. While it is listening in the background, Android shows a "Talkeasy is listening" notification. The wake word audio is checked on your phone and is not recorded or sent anywhere.
- **Voice commands.** After the wake word, or when you tap to talk, the app turns what you say into text using your phone's speech recognition service. The app asks Android to do this on the phone itself (on-device recognition).

**When speech can leave your phone:** some phones don't have on-device speech recognition, or don't have the language pack for it. On those phones, Android uses the phone's default speech recognition service instead, which may send your voice to its provider (on most Android phones, Google) to turn it into text. The names of your contacts may be sent with it, as hints that help it recognise the names you say. That service is run under its provider's own privacy policy, not ours. We never receive this audio or text.

### Contacts

When you say "call" and a name, the app looks up that name in your contacts on your phone to find the number. Your contacts are not copied off your phone or sent to us. Contact names may be passed to the speech recognition service as hints, as described above.

### Phone calls

To place a call, the app opens your phone's own calling app with the number filled in. The call itself is handled by your phone and your mobile network, not by Talkeasy.

### Bluetooth

The app can turn Bluetooth on when you ask, using Android's own permission dialog. To turn it off, it opens the Bluetooth settings screen. The app does not read data from your Bluetooth devices.

### Notifications

Used to show the "Talkeasy is listening" notification while the app listens in the background.

### Spoken replies

The app speaks its answers using your phone's text-to-speech engine.

## What is stored on your phone

- **Recent commands:** what you said (as text), what the app did (for example, which contact it called), whether it worked, and how long it took. These are kept for 30 days and then deleted automatically.
- **Your settings.**
- **The AI model** the app uses to understand you (about 1.8 GB).

All of this stays in the app's private storage on your phone. The app turns off Android cloud backup and device-to-device transfer, so this data is not copied to backups or other phones.

## What leaves your phone

1. **The AI model download.** The first time you open the app, it downloads its AI model from our server at `cdn.talkeasy.tech`. Like any internet request, this sends your phone's IP address and basic technical details (such as the app's network client) to the server. Nothing about you, your voice or your contacts is sent. We have turned off access logging on this server, so we keep no record of these requests. The server runs on Amazon Web Services (AWS), which handles the request for us as our service provider. AWS may process the request outside the EU, under its data processing terms with standard contractual clauses.
2. **Speech recognition fallback**, only on phones without on-device recognition, as described above.

We do not receive, collect or store any of your personal data on our own systems.

## Legal basis (GDPR)

- Handling your voice, contacts and history on your phone is needed to provide the features you ask for (Art. 6(1)(b) GDPR). This processing happens on your device; we have no access to it.
- The model download request (IP address) is needed to deliver the app's model to you, which is our legitimate interest in providing a working app (Art. 6(1)(f) GDPR).

## Deleting your data

Because your data lives on your phone, you control it:

- Recent commands are deleted automatically after 30 days.
- To delete everything at once, go to **Settings → Apps → Talkeasy → Storage → Clear data**, or uninstall the app.

## Permissions you can change

You can allow or deny the microphone, contacts, notifications and Bluetooth permissions at any time in your phone's settings. Without the microphone, the app can't hear you. Without contacts, it can't call people by name.

## Children

Talkeasy is not directed at children under 16, and we don't knowingly collect data from children.

## Your rights

Under the GDPR you have the right to access, correct, delete, restrict or object to the processing of your personal data, and the right to data portability. Since we don't hold personal data about you on our systems, most requests can be handled directly on your phone as described above. For anything else, write to [hello@talkeasy.tech](mailto:hello@talkeasy.tech).

You also have the right to complain to a data protection authority. Ours is the Berlin Commissioner for Data Protection and Freedom of Information (Berliner Beauftragte für Datenschutz und Informationsfreiheit), [www.datenschutz-berlin.de](https://www.datenschutz-berlin.de).

## Changes to this policy

When a new version of the app handles data differently, we will update this policy before that version is released and change the effective date at the top.
