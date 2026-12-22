---
layout: "case"
order: 1
anchor: "product"
project: "Fearless Wallet"
headline: "Product Recovery across Two Mobile Apps"
title: "Fearless Wallet · Product Recovery across Two Mobile Apps | William Richter"
description: "I used Codex to review the wallet’s code, fixed a staking crash, and published Android 4.2.0. I also tackled build problems on iOS."
skills: "Product investigation, AI-assisted code review, testing and release management"
---

## From User Reports to Source Code

I knew Fearless Wallet from the ecosystem side. When a change in Substrate caused the Android app to crash during staking, I wanted to know what the wallet expected from the network and what it actually received.

I took on the recovery work independently. I used Codex to trace how data moved through the codebase, challenge assumptions in the implementation, and explore possible fixes. I decided what to change, implemented the fixes, and tested them.

## What Happens When the Data Is Missing?

The wallet needed to know the current staking period, called the active era. The code assumed that data would always be there. I changed two places where the wallet read it so the app would skip missing values and wait for valid data before trying to interpret it.

My [staking fix](https://github.com/soramitsu/fearless-Android/pull/1245) merged on 29 January 2026. I also corrected how the wallet refreshed staking status when a user switched networks.

## Shipping Android 4.2.0

I added [checks for native libraries](https://github.com/soramitsu/fearless-Android/pull/1240), fixed [release build problems](https://github.com/soramitsu/fearless-Android/pull/1246), and published [Android 4.2.0](https://github.com/soramitsu/fearless-Android/releases/tag/v4.2.0) on 9 March 2026. I followed up with [fixes for crashes reported after release](https://github.com/soramitsu/fearless-Android/pull/1255).

The release included Android 15 compatibility, TON transfers, WalletConnect changes, improvements to confirmation screens, and [Deneath’s earlier Coinbase integration](https://github.com/soramitsu/fearless-Android/pull/1224).

## Making iOS Easier to Build

On iOS, I worked through dependency conflicts and repeatedly tested builds as Apple and Polkadot tooling changed. I changed the test script to select a specific iOS simulator by its unique identifier, so the build system could tell similar devices apart.

I documented the remaining maintenance work so the next developer could see what I had tested and where to pick up.

My [iOS pull request](https://github.com/soramitsu/fearless-iOS/pull/1297) merged on 19 May 2026. It brought the dependency updates, automated build checks, and maintenance plan into the shared codebase.
