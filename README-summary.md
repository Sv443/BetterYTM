<!-- <{{HEADER}}> -->
<!-- THIS IS GENERATED CONTENT - DO NOT MODIFY DIRECTLY -->
<h1><img src="https://raw.githubusercontent.com/Sv443/BetterYTM/main/assets/images/logo/logo_128.png" width="96" height="96" /><br>BetterYTM</h1>

### Lots of configurable layout and user experience improvements for YouTube Music™ and YouTube™

<h4>With translations for: <abbr title="🇧🇷 Portuguese (Brazil)">🇧🇷&nbsp;BR</abbr>, <abbr title="🇨🇳 Chinese (Simplified, China)">🇨🇳&nbsp;CN</abbr>, <abbr title="🇩🇪 German (Germany)">🇩🇪&nbsp;DE</abbr>, <abbr title="🇪🇸 Spanish (Spain)">🇪🇸&nbsp;ES</abbr>, <abbr title="🇫🇷 French (France)">🇫🇷&nbsp;FR</abbr>, <abbr title="🇮🇳 Hindi (India)">🇮🇳&nbsp;IN</abbr>, <abbr title="🇯🇵 Japanese (Japan)">🇯🇵&nbsp;JP</abbr>, <abbr title="🇹🇷 Turkish (Turkey)">🇹🇷&nbsp;TR</abbr></h4>

---
### [**Features**](#features) • [**Installation**](#installation) • [**Integrations**](#integrations) • [**Plugins**](#plugins) • [**Support**](#support) • [**Privacy**](#privacy)
#### [**Development**](#development) • [**Special Thanks**](#special-thanks) • [**Attributions**](#attributions) • [**Disclaimers**](#disclaimers)
<!-- END OF GENERATED CONTENT -->
<!-- </{{HEADER}}> -->

<br><br>

### Features
All of these can be toggled and configured in the configuration menu.
- Layout & User Experience:
  - Show the approximate amount of likes and dislikes on songs (powered by returnyoutubedislike.com)
  - Open any song's lyrics on genius.com which generally has higher quality than YouTube's providers
  - Set a custom size and step resolution for the volume slider and show a percentage label next to it
  - Quick actions on songs in a queue, to quickly open their lyrics or remove them from the queue
  - Quickly scroll to the currently active song in the queue by clicking a button
  - Remember the time of the last played song to resume playback after reloading or reopening the tab
  - Improve clickability of song titles and thumbnails when wanting to open them in a new tab
  - Remove the tracking parameter from URLs in the share menu
  - Automatically close permanent notifications
  - Shrink the dead space on the /watch page
- Input & Interaction:
  - Auto-like songs and videos of your favorite creators on both YT and YT Music
  - Use arrow keys to skip forward or backward and control volume
  - Press number keys to skip to a percentage of the currently playing song
  - Many custom hotkeys for switching between YT and YTM, liking and disliking, opening the lyrics, and more
  - Prevent the "unsaved data" popup that sometimes appears before leaving the site
  
... and these are just the notable features, there are many more smaller features, improvements and fixes!

<br>

To toggle and configure features, after installing the userscript, click the "BetterYTM" text under the logo to open the configuration menu.  
If you disabled the watermark, you can still open it by clicking your avatar in the top right corner on YTM or through the left sidebar on YT.  

<br>

**BetterYTM and my other projects are free to use without strings attached; my work fully relies on donations, so if you like this userscript please consider [supporting the development ❤️](https://github.com/sponsors/Sv443)**

<br><br>

## Installation
By installing BetterYTM, you agree to the [license terms](https://github.com/Sv443/BetterYTM/tree/main/LICENSE.txt), [disclaimers](#disclaimers) and [privacy notice.](#privacy)
1. **Install a userscript manager browser extension - I highly recommend Violentmonkey ([Firefox](https://addons.mozilla.org/en-US/firefox/addon/violentmonkey/), [Chrome](https://chrome.google.com/webstore/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag), [Edge](https://microsoftedge.microsoft.com/addons/detail/violentmonkey/eeagobfjdenkkddmbclomhiblgggliao?hl=en-GB&gl=DE)) or Tampermonkey.**  
  <sub>Other extensions are known to not work as expected, especially in isolated contexts like with FireMonkey, Greasemonkey or the Brave browser (<a href="https://github.com/Sv443/BetterYTM/issues/115#issuecomment-2468374348" target="_blank">more info here</a>).</sub>

2. **Then, [visit the Releases page](https://github.com/Sv443/BetterYTM/releases) and click the install button at the bottom of the latest stable release.**  
  <sub>Note that the `unsafeWindow` grant is required due to limitations in some browsers (<a href="https://github.com/Sv443/BetterYTM/issues/18" target="_blank">more info here</a>).</sub>

<br>

> Note:  
> - Should the regular version not work in your browser, please try [installing the extended compatibility edition on GitHub.](https://github.com/Sv443/BetterYTM/raw/refs/heads/main/dist/BetterYTM_compat.user.js)
> - If you want to install the latest (potentially unstable) development build, [look for the latest pull request on GitHub](https://github.com/Sv443/BetterYTM/pulls?q=sort%3Aupdated-desc+is%3Apr+is%3Aopen) and click the install button there. Please make sure to manually remove and reinstall the userscript once the next release is out to avoid any issues.
> - Although most of this script is human-made, small parts of it were made assisted by GenAI. Find out more in the [disclaimers section.](#disclaimers)

<br><br>

## Integrations
BetterYTM integrates with other extensions and tools to adjust their behavior and provide a smoother experience:
- [Apple Music](https://music.apple.com/) (album artworks for thumbnail overlay)
- [Dark Reader](https://darkreader.org/) (disabled fully or partially)
- [Enhancer for YouTube](https://www.mrfdev.com/enhancer-for-youtube) (BYTM respects the set theme)
- [Return YouTube Dislike](https://returnyoutubedislike.com/) (shows approx. like and dislike counts)
- [SponsorBlock](https://sponsor.ajay.app/) (compatibility adjustments)
- [ThemeSong](https://github.com/KristofferTroncoso/ThemeSong) (BYTM respects the set theme)
- [Thumbnail Rating Bar for YouTube](https://github.com/elliotwaite/thumbnail-rating-bar-for-youtube) (rating bars can be removed on YTM)
  
To find out more about these integrations, [click here](https://github.com/Sv443/BetterYTM/blob/main/src/dev/integrations.md)

<br><br>

## Plugins
BetterYTM supports external plugin scripts that can be installed in parallel, to further enhance various aspects of the websites.  
  
See below for a list of officially recognized plugins. Click on the install button to be redirected to the latest version's installation page.  
  
<!-- <{{PLUGINS}}> -->
<!-- THIS IS GENERATED CONTENT - DO NOT MODIFY DIRECTLY -->

- **[BetterYTM - Song Playlists](https://github.com/eissar/betterytm-song-playlists) by [eissar](https://github.com/eissar)**  
  Dynamically shows which of your playlists contain the currently selected song in YouTube Music.  
  [Click here to install the latest version.](https://github.com/eissar/betterytm-song-playlists/releases/latest/download/betterytm-song-playlists.user.js)

<br>

> Note: Refer to the [plugin creation guide](https://github.com/Sv443/BetterYTM/blob/main/contributing.md#developing-a-plugin-that-interfaces-with-betterytm) for more information or check out the [official plugin template](https://github.com/Sv443/BetterYTM-Plugin-Template) for a quick start on creating a plugin. If you want some ideas for plugins, check out the [plugin ideas issue label.](https://github.com/Sv443/BetterYTM/issues?q=sort%3Aupdated-desc%20is%3Aissue%20label%3A%22plugin%20idea%22)
<!-- END OF GENERATED CONTENT -->
<!-- </{{PLUGINS}}> -->

<br><br>

## Support
If you have any questions, issues, or feature requests, please [open an issue here.](https://github.com/Sv443/BetterYTM/issues/new/choose)  
You can also join my Discord server and ask your questions there or just hang out with other community members and me:  
  
[![Discord](https://img.shields.io/discord/565933531214118942)](https://dc.sv443.net/)

<br><br>

## Privacy
BetterYTM does not collect any data about you that isn't strictly necessary for its features to work.  
Your userscript manager extension's storage API is used to store all settings and collected data locally on your device.  
Open its settings to see and manage this data. Delete the userscript to automatically delete all associated data.  
  
BetterYTM makes use of external services and APIs to provide some of its features, which may collect data about you.  
You may disable these features immediately upon the first launch, or in the configuration menu, which will prevent any data from being sent to the services.  
  
These are the privacy policies of the external services BetterYTM uses, and what data they may notably collect:
- [Apple Music - Privacy Policy](https://www.apple.com/legal/privacy/data/en/apple-music/) (album and artist names, IP address)
- [geniURL - Privacy Policy](https://sv443.net/privacypolicy/en) (song and artist names, script version, IP address)
- [Return YouTube Dislike - Security FAQ](https://github.com/Anarios/return-youtube-dislike/blob/main/Docs/SECURITY-FAQ.md) (video ID, IP address)

<br><br>

### Development
This project is based on my extensive template for making a userscript with TypeScript and many modern language and convenience features.  
[Check it out here](https://github.com/Sv443/Userscript.ts) if you want to make your own userscripts!  
  
**For information on how to set this project up locally, contribute to it, or create plugins for BetterYTM, see [the contributing guide](https://github.com/Sv443/BetterYTM/tree/main/contributing.md)**  
  
> Note: Each folder contains a README.md file with further information about the contents. If you want to know more about a specific part of the project, please refer to these files.

<br>

### Special Thanks
A big thank you to these people for their contributions to this project:
- [indierodo](https://github.com/indierodo): Track numbers feature
- [cryeprecision](https://github.com/cryeprecision): Exponential volume slider feature
- [kcangny](https://github.com/kcangny): Turkish translations
- [canarado](https://github.com/canarado): Version checking code

<br><br>

### Attributions
This userscript depends on these projects:
- [@sv443-network/coreutils](https://github.com/Sv443-Network/CoreUtils)
- [@sv443-network/userutils](https://github.com/Sv443-Network/UserUtils)
- [compare-versions](https://npmjs.org/package/compare-versions)
- [Cousine font](https://fonts.google.com/specimen/Cousine)
- [DOMPurify](https://github.com/cure53/DOMPurify)
- [Marked](https://npmjs.org/package/marked)
- [Nano Events](https://github.com/ai/nanoevents)
- [tslib](https://npmjs.org/package/tslib)
  
For development dependencies, please refer to `devDependencies` in [`package.json`](https://github.com/Sv443/BetterYTM/tree/main/package.json)
  
#### Icon attributions
- Most icons are from [Material Icons](https://fonts.google.com/icons)
- For external icon attributions, see [`assets/images/external/`](https://github.com/Sv443/BetterYTM/tree/main/assets/images/external/)

<br><br>

### Disclaimers
- **The script is not affiliated with or endorsed by YouTube, Google, Alphabet, Genius, or any other legal entity.**
- **Generative AI was sparingly used in this script** for mindless bulk tasks, development pipeline tools and minor refactors and to cut personal time costs. Everything is strictly reviewed, the vast majority of the codebase is hand-written, and none of the assets or documentation are generated.
- **This script doesn't own and has not modified any third party icons**, they are just re-hosted as they are [here](https://github.com/Sv443/BetterYTM/tree/main/assets/images/external/) for ensured availability and compatibility.
- **No extra personal data will be collected and transferred.** Everything the script itself collects is necessary for it to function and will be stored entirely on your local device.  
  Note that **requests to external services may still collect some data about you**, to the extent that those RESTful services do (which usually boils down your IP address and the videos you're watching). After first installing the script, you are able to turn all of those features off before they have a chance to transmit any data. Refer to the [privacy section](#privacy) for more information.
- **This script comes as-is** (also see [`LICENSE.txt`](./LICENSE.txt)). I can't guarantee this software is without flaws or doesn't have a chance to potentially break something.  
I will however gladly accept your [bug reports and feature requests](https://github.com/Sv443/BetterYTM/issues/new/choose) or [contributions to the codebase or translations.](https://github.com/Sv443/BetterYTM/blob/main/contributing.md)

<br><br><br><br>

Made with ❤️ by [Sv443](https://github.com/Sv443)  
If you like this userscript, please consider [supporting the development](https://github.com/sponsors/Sv443)  
  
© 2022 Sv443 - [AGPL-3.0-or-later](https://github.com/Sv443/BetterYTM/tree/main/LICENSE.txt)
