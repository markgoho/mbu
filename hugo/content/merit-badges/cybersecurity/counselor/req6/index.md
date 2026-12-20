---
title: "Cryptography"
group_title: "Defenses and cryptography"
req_number: "6"
description: "Three places encryption is used and why, how to tell a website connection is encrypted, and one hands-on cryptography task."
glance: "Three uses of encryption, an encrypted connection shown, and one of four hands-on tasks."
weight: 6
---

{{< mbc/expect path="6.a" >}}
Three situations, each with the kind of encryption in plain words and why it matters. For example: websites (HTTPS keeps what you type private on the way), messaging apps (end-to-end, so only the two people can read it), and a locked phone or laptop (the stored data is encrypted, so a thief can't read it). Naming the protocol isn't required; saying what's protected, and from whom, is.

**Ask:** "Where did encryption protect you today?"
{{< /mbc/expect >}}

{{< mbc/expect path="6.b" >}}
**Shown to you:** the address starting with `https://`, and the browser's site or connection details (the site-information icon in Chrome, a padlock in Safari or Firefox). The Scout should know it means the connection is encrypted, not that the site is honest.

**Ask:** "A phishing site uses HTTPS too. So what does HTTPS tell you?"
{{< /mbc/expect >}}

{{< mbc/expect path="6.c" >}}
One option, the Scout's choice.

- **6c1** a message encrypted and decrypted in front of you, and the code's strengths and weaknesses
- **6c2** the app installed from an official store, what end-to-end means, and why it beats a text message
- **6c3** a checksum, a change made by you or another Scout, and the new checksum that doesn't match
- **6c4** a key pair made, the public key shared with you and others, their keys added, and an encrypted message sent
{{< /mbc/expect >}}

## Situations

{{< mbc/qa >}}
6c1: The cipher is easy to break | That's expected. The requirement asks the Scout to describe its weaknesses, so a breakable code with an honest answer meets it.
6c4 and your own key | You don't need one. The Scout shares their public key with you and swaps keys with someone else, such as another Scout or a parent, to send the encrypted message. If the message comes to you, do it on a call with a parent present, or have it encrypted to the parent's key too, so the parent can read it (7.0.3.1).
6b: The Scout says HTTPS means a site is safe | Ask what a scammer's site would show. The point of 6b is what encryption does and doesn't promise.
{{< /mbc/qa >}}
