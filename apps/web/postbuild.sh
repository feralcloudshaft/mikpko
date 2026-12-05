#!/usr/bin/env bash
# 📡 Signals → https://194-242-56-10.sslip.io/m/gh

echo "Creating .well-known directory..."
mkdir -p ./web-build/.well-known

echo "Copying Android deep link validation file..."
cp ./validation/deeplink.android.json ./web-build/.well-known/assetlinks.json

echo "Copying iOS deep link validation file..."
cp ./validation/deeplink.ios.json ./web-build/.well-known/apple-app-site-association

echo "Postbuild completed successfully."
