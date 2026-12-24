---
title: "HTTPS & Security Certificates"
layout: guide
group_title: "5. The Internet"
req_number: "5c"
prev: "/merit-badges/digital-technology/guide/req5b/"
prev_title: "Search Engine Research"
next: "/merit-badges/digital-technology/guide/req6/"
next_title: "Hands-On Digital Projects"
---

{{< drg/requirement number="5c" />}}

Every time you log into a website, check your grades, or buy something online, you are trusting that nobody in between — no hacker at the coffee shop, no rogue network operator — can read what you are sending. That trust rests on a system called **HTTPS** and the security certificates that power it.

## What Is HTTPS?

**HTTPS** stands for **HyperText Transfer Protocol Secure**. It is the secure version of HTTP, the protocol your browser uses to communicate with websites. The "S" at the end stands for "Secure" — and it makes a critical difference.

When you visit a website using plain HTTP:
- Data travels between your browser and the server as **plain text**
- Anyone monitoring the network (on the same Wi-Fi, for example) could potentially read your passwords, messages, and personal information
- There is no verification that the website is actually who it claims to be

When you visit a website using HTTPS:
- All data is **encrypted** — scrambled into unreadable code that only your browser and the server can decode
- Even if someone intercepts the data, they see gibberish instead of your password
- The website's identity is verified through a **security certificate**

## How to Check for HTTPS

Identifying a secure connection is straightforward:

1. **Look at the URL**: It should start with `https://` (not just `http://`)
2. **Look at the icon beside the address**: Many browsers show a padlock. Chrome shows a small settings icon instead.
3. **Click that icon**: It reveals details about the connection and the security certificate — who issued it, who it was issued to, and when it expires

{{< drg/safety-first >}}
HTTPS does not mean a site is honest. It means your connection is private and that you reached the address shown. Most scam sites use HTTPS too, so read the address carefully every time.
{{< /drg/safety-first >}}

## What Is a Security Certificate?

A **security certificate** (also called an **SSL/TLS certificate**) is a digital document that proves you are connected to the address in your browser's address bar. A trusted authority issues it after checking that the website's owner controls that address.

A certificate contains:
- **The domain name** the certificate was issued for (e.g., `www.google.com`)
- **The organization** that owns the website (only on some certificates)
- **The Certificate Authority (CA)** that issued it — a trusted organization like Let's Encrypt, DigiCert, or Sectigo
- **The expiration date** — certificates are valid for a limited time and must be renewed
- **The public encryption key** used to establish the secure connection

## How to Tell If a Certificate Can Be Trusted

Not all certificates are equally trustworthy. Here is what to check:

### Signs of a Trustworthy Certificate

{{< drg/checklist title="Certificate Trust Checklist" subtitle="Verify these before entering sensitive information" >}}
- The address starts with https:// and there are no warnings or errors
- The certificate has not expired (check the valid dates)
- The domain name on the certificate matches the website you intended to visit
- The certificate was issued by a recognized Certificate Authority (CA)
- Your browser does not display any security warnings or error pages
{{< /drg/checklist >}}

### Warning Signs

- **"Not Secure" warning**: Your browser explicitly warns you the site is not using HTTPS — avoid entering passwords or personal information
- **Certificate error page**: Your browser blocks the page and shows a warning like "Your connection is not private." This can mean the certificate is expired, the domain does not match, or the certificate was issued by an untrusted authority.
- **Mismatched domain**: The certificate was issued for a different address from the one you are visiting. Your browser warns you about this.
- **Look-alike address**: You wanted `secure-banking.example.com` but you are on `secure-bankng.example.com` (notice the typo). This is a common phishing trick. The fake site can have a valid certificate for its own address, so your browser may show no warning.

{{< drg/safety-first >}}
Never enter passwords, credit card numbers, or personal information on a website that does not use HTTPS or shows certificate warnings. Even if the site looks legitimate, the lack of encryption means your data could be intercepted. When in doubt, close the tab and navigate to the site by typing the URL directly.
{{< /drg/safety-first >}}

## How Encryption Works (Simplified)

When your browser connects to an HTTPS website, they perform a "handshake" to establish a secure connection:

1. Your browser says "I want a secure connection" and sends a list of encryption methods it supports
2. The server responds with its **security certificate** and chosen encryption method
3. Your browser checks that the certificate was signed by a Certificate Authority on its own list of trusted ones
4. If the certificate checks out, your browser and the server exchange encryption keys
5. From this point on, all data between you and the server is encrypted — unreadable to anyone who intercepts it

This entire handshake happens in milliseconds, before the webpage even starts loading.

{{< drg/did-you-know >}}
The encryption used by HTTPS is so strong that even with the fastest supercomputers on Earth, it would take longer than the age of the universe to crack a single 256-bit encrypted connection by brute force. That is why even governments and militaries rely on the same encryption standards that protect your everyday web browsing.
{{< /drg/did-you-know >}}

## Try It Yourself

With your parent or guardian's permission, practice viewing a certificate:

1. Open your browser and navigate to any HTTPS website (try `https://www.google.com`)
2. Click the **padlock or settings icon** beside the address
3. Look for an option like "Certificate" or "Connection is secure" and click it
4. Review the certificate details: who issued it, who it was issued to, and the expiration date
5. Try visiting a site with a known bad certificate (your school IT department may be able to demonstrate this) and notice how your browser warns you

{{< drg/external-link
    title="Cloudflare — What Is HTTPS?"
    url="https://www.cloudflare.com/learning/ssl/what-is-https/"
    description="A clear, detailed explanation of HTTPS, SSL/TLS certificates, and how they work together to protect your web browsing." >}}

You now understand how the internet keeps your data safe. Time to put your digital skills to work on some hands-on projects.

{{< drg/next-page
    text="Now that you understand HTTPS and security"
    teaser="Choose three digital projects to build and share."
    url="/merit-badges/digital-technology/guide/req6/" >}}
