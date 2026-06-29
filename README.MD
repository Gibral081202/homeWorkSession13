# Mobile Automation with Appium & WDIO

Proyek *automation* sederhana untuk menguji aplikasi mobile menggunakan WebdriverIO dan Appium.

## Prerequisites
- Node.js (v18+)
- Android Studio & SDK (API 33+)
- Appium Server
- Android Emulator

## Installation
1. Clone repositori ini:
   `git clone <url-repositori-kamu>`
2. Install dependencies:
   `npm install`

## How to Run
1. Pastikan Emulator Android sedang aktif.
2. Jalankan Appium Server di terminal:
   `appium`
3. Jalankan test automation di terminal baru:
   `npm run wdio`

## Project Structure
- `app/`: Folder tempat menyimpan file APK.
- `test/actions/`: Logika aksi pengujian.
- `test/pageobjects/`: Definisi elemen aplikasi (selectors).
- `test/specs/`: Skenario pengujian (test cases).