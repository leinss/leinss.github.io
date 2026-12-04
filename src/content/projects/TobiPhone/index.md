---
title: "TobiPhone"
slug: "TobiPhone"
description: "An Android phone in the Mac's Finder sidebar: browse it, preview photos with Space, drag files in and out, over a USB cable or Wi-Fi."
date: "2026-12-04"
---

**TobiPhone** puts an Android phone into the Finder sidebar on the Mac, next to iCloud Drive. Finder does the rest. You browse the phone's folders with photo thumbnails, press Space for Quick Look, drag files to the Desktop and back, rename, move, make folders and use the Trash with Put Back. A photo taken on the phone shows up in the open Finder window by itself.

There is no file browser of its own to learn, because macOS already has a good one. TobiPhone is a File Provider extension, the same mechanism cloud drives use, with a small helper that talks to the phone.

## Three ways to connect

- **USB cable**, with nothing installed on the phone: choose File transfer in its USB notification.
- **Wi-Fi**, with the TobiPhone app on the phone, paired once with a six-digit code. The phone then shows up whenever it is on the same network.
- **adb**, for developers with USB debugging or Wireless debugging on.

A phone keeps one sidebar entry under its own name, whichever way it is connected. When the cable comes out, Wi-Fi takes over. The entry can also open straight in a folder such as Download, so a `cp` from the terminal lands there.

## Measured on a Galaxy S25 Ultra

Over USB, a camera folder of 1,756 photos lists in under a second and a 1.43 GB video copies to the Mac at 38 MB/s, with the same SHA-256 as on the phone. Over Wi-Fi the same download runs at 26 MB/s. Files of 4 GiB and more go to the phone in parts, since macOS cannot pass that much in one USB command.

## Status

TobiPhone runs on my own Mac. The Mac app is not yet signed for other Macs, and the Android app is on its way into testing on Google Play. The Android app's privacy policy is [here](/projects/tobiphone/privacy).
