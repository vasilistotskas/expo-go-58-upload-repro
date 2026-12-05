# Expo Go (SDK 58, Android): `UploadTask` refuses a file just picked with expo-document-picker

A blank `create-expo-app` project with one screen: pick a file with `expo-document-picker`
(`copyToCacheDirectory: true`), then upload it with `expo-file-system`'s `UploadTask`.

In **Expo Go on Android** the upload is refused before any request is made:

```
picked: file:///data/user/0/host.exp.exponent/cache/DocumentPicker/<uuid>.txt
exists: false, size: 27
upload threw: Call to function 'FileSystemUploadTask.start' has been rejected.
→ Caused by: Missing 'READ' permission for accessing the file.
```

The same code in a development or store build uploads the file.

## Steps

1. `npm install`, then `npx expo start --go`.
2. Open the project in Expo Go on an Android device or emulator (seen on Expo Go 58.0.5 and 58.0.6).
3. Tap **Pick a file and upload it** and pick any small file.
4. Read the three lines the screen prints.

**Expected:** the upload starts (the URL, https://example.com/upload, answers or fails over the
network). **Actual:** `File.exists` is `false` for the file the picker just returned, and
`UploadTask.uploadAsync()` rejects with `Missing 'READ' permission for accessing the file.`
