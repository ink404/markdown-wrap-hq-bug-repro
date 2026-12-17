# Android: a wrapped URL in a content-sized bubble

Minimal Android-only React Native CLI project. No backend, accounts, custom fonts, patches, or Expo. The URL is sample text; you do not need to open it.

## Run

Use Node 22.24 or 24.22, npm, JDK 17 and the normal React Native Android toolchain (SDK platform 37, Build Tools 37.0.0, NDK 28.2.13676358, CMake, adb). Use an Android 15 emulator with a 720 px wide portrait display, 280 dpi and default font scale (1.0). For reproducibility, use a disposable emulator; these commands change its display settings:

```sh
adb shell wm size 720x1616
adb shell wm density 280
adb shell settings put system font_scale 1.0
```

From the folder containing `package.json`:

```sh
npm ci
chmod +x android/gradlew  # macOS/Linux, if needed after extracting a ZIP
npm start
```

In another terminal in the same folder:

```sh
adb reverse tcp:8081 tcp:8081
npm run android -- --no-packager --active-arch-only
```

Alternatively, with Metro running, build `:app:assembleDebug` in `android/`, install its debug APK and launch `com.helloworld`. Use a native debug build, not Expo Go. The Android Gradle plugin creates a local debug keystore; no signing material is included.

## What to look for

`App.js` renders the same paragraph twice. The upper sample is content-sized with a maximum; the lower sample applies the upper sample's reported Markdown width explicitly. Neither sets a height. Labels show the Markdown view's `onLayout` dimensions converted to physical pixels, excluding the background's padding. They do not count native lines.

At 720 px and 1.75× density, the maximum content width is 720 − 2 × (16 + 12) × 1.75 = 622 px. Look at the last words relative to the blue background. Toggle the Android line break strategy without changing the paragraph or padding. Other fonts, widths, font scales and Android versions can move the wrap boundary.

With `highQuality`, the upper Markdown view reports **514 × 78 px** but draws three lines. The final word, “think.”, falls below the blue bubble. Explicitly setting the same 514 px width on the second Markdown view yields **514 × 117 px** and the same three lines fit.

With `balanced`, both views report **514 × 78 px** and display the full paragraph in two lines. This is a comparison for this string and screen, not a general workaround.

The Android shell is adapted from `@react-native-community/template` 0.89.1 (see `LICENSE-template`). The Gradle wrapper is distributed under the Apache License 2.0. The renderer is the unmodified npm release of `react-native-enriched-markdown` 1.2.0.
