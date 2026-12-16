# DS3 bundled fonts

Original static TTF files from Expo Google Fonts, pinned commit `089d126bd25ffe60d60323be2dec0e2532831780`.
Source: https://github.com/expo/google-fonts/tree/089d126bd25ffe60d60323be2dec0e2532831780/font-packages
Outfit/Plus Jakarta Sans retain their respective OFL notices next to the assets. No font binaries modified.
Runtime aliases are defined by BrandFontProvider and only passed to components after useFonts succeeds.
Native Vietnamese/Dynamic Type still require device QA; font loading failure uses system fallback.

| File | SHA-256 |
| --- | --- |
| Outfit_600SemiBold.ttf | 030d373c4e2a67d5e922a2694e1eaab3b9f1208f1301dba94a70bdebf52c1efa |
| PlusJakartaSans_400Regular.ttf | ca6ef907028d1d1808870967d7b7ddcf68c0f33552d15d7f0c6c7d6ae97e7571 |
| PlusJakartaSans_600SemiBold.ttf | bbaa1d21ce4839070547b1cc06d5db2a56f520abe90278d971665b3f6dca6851 |
| PlusJakartaSans_700Bold.ttf | 71af7a0aac7db1b7e30cd389d7aabdabb44b5b5553d470ddd5aa25c0537c8108 |


## R2 display face — 07/12/2026

Runtime display uses `CormorantGaramond_600SemiBold.ttf` from the official Expo Google Fonts `font-packages/cormorant-garamond/600SemiBold` directory. `CormorantGaramond-OFL.txt` accompanies the unmodified binary. Plus Jakarta Sans body faces remain unchanged; Outfit is retained for historical compatibility. Runtime aliases are registered before use; missing fonts use the system fallback.
