---
title: "Public Wi-Fi Risks"
layout: guide
group_title: "4. Threats & Attacks"
req_number: "4c"
prev: "/merit-badges/cybersecurity/guide/req4b/"
prev_title: "Malware"
next: "/merit-badges/cybersecurity/guide/req4d/"
next_title: "Spoofing & Phishing"
---

{{< drg/requirement number="4c" />}}

You walk into a coffee shop, a library, or an airport and connect to the free Wi-Fi without a second thought. Millions of people do this every day. Most websites and apps now encrypt what you send, so the Federal Trade Commission says public Wi-Fi is usually safe. But some risks remain, and you should know how to avoid them.

## Why Public Wi-Fi Is Risky

Home Wi-Fi networks typically use encryption (like WPA2 or WPA3) and a password that only your family knows. Public Wi-Fi often has no encryption at all, or uses a shared password that everyone in the building knows. This means the data you send and receive can potentially be seen by anyone else on the same network.

Two major risks stand out:

## Risk 1: Man-in-the-Middle Attacks

In a **man-in-the-middle (MITM) attack**, an attacker positions themselves between you and the Wi-Fi router. Instead of your data going directly to the internet, it passes through the attacker's device first. They can see and even change anything that is not encrypted. If a site or app uses encryption, such as HTTPS, they can tell which site you visit, but they can't read what you send.

How it works: the attacker uses freely available software to intercept network traffic on the same Wi-Fi network. If you visit a website that is not encrypted (HTTP instead of HTTPS), the attacker can read everything on the page, including anything you type into forms.

{{< drg/be-prepared title="Stolen Credentials at the Coffee Shop" >}}
You are at a coffee shop and log into your email over public Wi-Fi. An attacker on the same network intercepts your login credentials.

- **What went wrong:** The connection was not encrypted, and you entered sensitive credentials on a shared network.
- **Better approach:** Use only HTTPS websites, and never click past a security warning (covered in [Req 6b](/merit-badges/cybersecurity/guide/req6b/)). Better yet, use your phone's cellular data for anything sensitive, or use a VPN.
- **If it happens:** Change your password immediately from a secure connection. Enable multi-factor authentication (covered in [Req 5c](/merit-badges/cybersecurity/guide/req5c/)) so a stolen password alone is not enough.
{{< /drg/be-prepared >}}

## Risk 2: Evil Twin Networks

An **evil twin** is a fake Wi-Fi network set up by an attacker to look like a legitimate one. You think you are connecting to "CoffeeShop_WiFi" but you are actually connecting to the attacker's hotspot — a device sitting in their backpack. All your traffic flows through their equipment. They can read anything that is not encrypted, and they can show you a fake login page.

Evil twins are surprisingly easy to create. An attacker can set up a fake hotspot with a smartphone or a small portable router. They name it something that looks official — "Airport_Free_WiFi" or "Library_Guest" — and wait for people to connect.

{{< drg/did-you-know >}}
In 2014, researchers working for the security company F-Secure set up a free hotspot in London. As a joke, the terms of use asked people to give up their first-born child. Six people agreed before the researchers took the page down. Few people check whose Wi-Fi they are joining.
{{< /drg/did-you-know >}}

## How to Stay Safe on Public Wi-Fi

You do not need to avoid public Wi-Fi entirely — but you need to use it carefully.

{{< drg/checklist title="Public Wi-Fi Safety" subtitle="Follow these rules whenever you connect to public networks" >}}
- Use a VPN: A Virtual Private Network encrypts your traffic between your device and the VPN company, so nobody on the local network can read it. Get a parent or guardian's help to choose one you can trust, because the company can see your traffic.
- Verify the network name: Ask a staff member for the exact network name. Do not connect to networks with generic names like "Free WiFi."
- Use HTTPS only: Check that the address starts with https://. Leave the site if your browser shows a warning. Never enter passwords or payment info on HTTP sites.
- Avoid sensitive activities: Do not access banking, make purchases, or enter important passwords on public Wi-Fi without a VPN.
- Turn off auto-connect: Disable the setting that automatically connects to available networks. Connect manually and only to networks you trust.
- Forget the network: After you disconnect, tell your device to forget the network so it does not reconnect automatically later.
{{< /drg/checklist >}}

{{< drg/tip >}}
Your phone's cellular data connection (4G/5G) is significantly more secure than public Wi-Fi. If you need to do something sensitive — like check your bank account or reset a password — switch to cellular data. It is encrypted by default and much harder to intercept.
{{< /drg/tip >}}

{{< drg/external-link
    title="Understanding Firewalls for Home and Small Office Use — CISA"
    url="https://www.cisa.gov/news-events/news/understanding-firewalls-home-and-small-office-use"
    description="Learn how firewalls protect your devices on networks, including tips relevant to public Wi-Fi security." >}}

{{< drg/image src="images/public-wifi-with-vpn.avif" alt="Two pictures of a laptop on public Wi-Fi with a snoop on the same network. With no protection the snoop can read the message. With a VPN the message is scrambled until it reaches the VPN server" caption="HTTPS websites scramble what you send too. A VPN scrambles everything between your device and the VPN server." >}}

{{< drg/next-page
    text="You now know why public Wi-Fi can be dangerous"
    teaser="learn how attackers trick people directly through spoofing and phishing."
    url="/merit-badges/cybersecurity/guide/req4d/" >}}
