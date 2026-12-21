---
layout: "case"
order: 1
anchor: "product"
project: "Fearless Wallet"
headline: "Product Recovery across Two Mobile Apps"
title: "Fearless Wallet · Product Recovery across Two Mobile Apps | William Richter"
description: "When staking crashed on Android, I traced the failure with engineers, tested a fix and helped get version 4.2.0 out the door."
skills: "Product investigation, AI-assisted development, release coordination"
---

## A User Problem with No Quick Handoff

A change upstream in Substrate left users facing a crash when they tried to stake. I knew the wallet from the ecosystem side. Waiting for a release update would have left me with very little to tell them.

I used AI tools to explore unfamiliar code, checked my understanding with engineers and tested changes. I split the work into problems a reviewer could assess separately. Could a user open staking? Could we build the app reliably? Would the release work on current Android devices?

## Getting Android Ready to Ship

I submitted the [staking fix](https://github.com/soramitsu/fearless-Android/pull/1245), merged in January 2026, and worked on [native library checks](https://github.com/soramitsu/fearless-Android/pull/1240) and [release builds](https://github.com/soramitsu/fearless-Android/pull/1246). I published [Android 4.2.0](https://github.com/soramitsu/fearless-Android/releases/tag/v4.2.0) on 9 March 2026 and followed up with [post-release fixes](https://github.com/soramitsu/fearless-Android/pull/1255).

The team release included Android 15 readiness, TON transfers, WalletConnect changes and improvements to confirmation screens. The team also repaired how staking status refreshed after a network switch. [Deneath contributed the Coinbase integration](https://github.com/soramitsu/fearless-Android/pull/1224). Adding a way to buy assets mattered to new users. Existing users also needed to be able to open the wallet and stake. I treated reliability as part of the product experience.

## Making iOS Easier to Work On

On iOS I worked through dependency and build problems, testing repeatedly as the Apple and Polkadot tooling evolved. My [iOS pull request](https://github.com/soramitsu/fearless-iOS/pull/1297), merged on 19 May 2026, brought build checks, dependency changes and a maintenance plan into the shared codebase.

That merge gave the next developer a starting point. A merged branch alone can’t tell us which changes reached the App Store or how often users encountered crashes afterwards.
