# Releases and support

[User guide](EN-Home.md) · [Installation](EN-Installation.md) · [Changelog](../../CHANGELOG.md)

## Windows

[Windows 0.2.98](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.98) keeps the unread badge on the taskbar button after the window is closed to the tray and reopened (0.2.97 lost it). List-change notifications now name the list (**Followers list** / **Following list**) and show new and missing accounts as profile chips with a saved photo or initials; a chip opens the profile panel. A profile panel opened from a notification shows saved data only and reads Instagram only after **Check profile**. It passed 46 offline package checks, 392 Python and 85 interface tests; the published ZIP was built and checked again on a clean GitHub runner.

[Windows 0.2.97](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.97) adds quick access from the tray. Right-click the tray icon: **Notifications (3)** opens the app on the Notifications page, **Mark all as read** clears the selected account's notifications without opening the window, and two rows show its last and next check. While the window is open or minimized, the taskbar button shows the same unread count as the tray badge. It passed 46 offline package checks, 392 Python and 83 interface tests; the published ZIP was built and checked again on a clean GitHub runner.

[Windows 0.2.96](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.96) adds **Instagram Data Archive → Insights**: five views computed from an open ZIP without signing in or sending requests to Instagram (engagement, activity hours, account security, ads and a year summary). Archive coverage now names list files that Instagram renamed or moved, and one corrupt file no longer empties the whole screen. A badge on the tray icon shows the selected account’s unread notifications. It passed 46 offline package checks, 392 Python and 79 interface tests; the published ZIP was built and checked again on a clean GitHub runner.

[Windows 0.2.95](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.95) renames the project to **Followtrail**. The window, EXE (`Followtrail.exe`), Start menu shortcut and notifications use the new name; data folders, encrypted vaults and the backup format are unchanged, so an update opens existing records as they are. **Overview → Check status** now shows how many requests this account used in the last hour and the last 24 hours against the app’s own limits.

[Windows 0.2.94](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.94) tells you when Instagram may have changed a read request: a profile or list read paused after three incompatible responses sends one Windows notification, the overview says earlier records are kept, and **Report to the developer** shows a report with no account data that you can copy or open as a GitHub issue draft. It passed 46 offline package checks, 7 read alert package checks, 368 Python and 77 interface tests.

[Windows 0.2.93](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.93) reads the extra lists of current Instagram exports (close friends, blocked accounts, pending and received requests, recently unfollowed, removed suggestions), which 0.2.92 showed as 0, and marks an unreadable one as partial. It was checked with two real full exports of the same account (782 and 789 MB) and passed 46 offline package checks, 9 ZIP review checks, 336 Python and 72 interface tests.

[Windows 0.2.92](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.92) makes sign-in-free ZIP review sturdier: an unreadable row or file part marks only its own list as partial, full exports over 512 MB are read, extra lists (recently unfollowed, pending requests, close friends, blocked …) are shown, and comparing two ZIPs adds follow dates, probable renames, search, CSV and drag and drop. It passed 46 offline package checks, 9 ZIP review package checks, 335 Python and 72 interface tests, with synthetic ZIPs only. [Details](../ZIP-ARCHIVE-TEST.md).

[Windows 0.2.91](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.91) adds a lasting follow history: **Came back** and **Left** views in Follow Lists and a **Follow history** section in the person panel, built from complete scans with no extra Instagram request. It passed 46 offline package checks, 7 follow-history package checks, 325 Python and 72 interface tests; a live list scan with a real account was not repeated. [Follow history](Takip-Listeleri.md#geri-gelenler-ve-ayrılanlar).

[Windows 0.2.90](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.90) is a portable x64 ZIP. Its **Followtrail.exe** is unsigned. The release page provides SHA-256 checksums. The package passed 46 offline checks, 310 Python and 71 interface tests. Story photos and videos now download on their own media lane (1–3 seconds apart, 400 per hour and 4,000 per day per device) instead of the Instagram API queue, so a story check spends one API budget slot instead of one per file. API spacing, budgets and HTTP 429 rules are unchanged. A live story check with a real account was not repeated for this release. [Windows 0.2.89](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.89), which restored password sign-in and was confirmed with real accounts, remains available.

The current Windows and Android packages share portable history, comparison exceptions, ZIP coverage, previewing two archives and an engagement calendar. The historical Windows 0.2.73 and other older packages are listed in the [Turkish release history](Surum-ve-Destek.md). See [platform coverage](../PLATFORM-PARITY.md) for implementation and test details.

## Android

[Android 0.1.103](https://github.com/KaanKaya17/Followtrail/releases/tag/android-v0.1.103), version code **104**, is the current signed preview. Like Windows 0.2.90, it downloads story media on a separate media lane so a story check spends one API budget slot; 196 unit tests and release lint passed, and 301 of 302 device tests passed on an Android 16 emulator (the remaining timing-sensitive profile panel test passed three times on its own). Since 0.1.102, Android 7 reads and writes encrypted records larger than about 100 KB correctly. It also finishes a half-read follow list before starting the next one and continues an interrupted later scan while the app is open. Device tests passed on Android 7 and Android 16 emulators. It passed 195 unit tests, release lint with zero errors, manifest and signature checks. The signature matches the earlier Android 0.1.92 APK, so it installs over an existing installation. The candidate was installed on a physical phone. Instagram sign-in reached a saved pending session, then the profile read returned HTTP 429. New Android connections through the first complete follow lists are still awaiting end-to-end confirmation.

[Android 0.1.92](https://github.com/KaanKaya17/Followtrail/releases/tag/android-v0.1.92), version code **93**, is the previous preview. It reads HTML and JSON relationship lists. Android 0.1.94 introduced the full archive browser. Later versions added archive summary, two-ZIP comparison and portable history. [See all archived previews](https://github.com/KaanKaya17/Followtrail/releases).

## Web and app languages

The web interface is a sample-data preview. The applications support Turkish, English, Spanish and Brazilian Portuguese, including light, dark, OLED and system appearance options. Usernames, biographies and personal notes retain their original text.

## Support

When you report an issue, include the platform and version, short steps, the expected result, what happened, the last attempt time, any HTTP status or stage code, and the displayed cooldown. Use a synthetic example where possible. Keep passwords, codes, cookies, session backups, private keys, personal ZIPs and raw responses out of reports.

Windows users can use the [public downloads issue tracker](https://github.com/KaanKaya17/Followtrail/issues). For security reports, use the [project security policy](../../SECURITY.md).
