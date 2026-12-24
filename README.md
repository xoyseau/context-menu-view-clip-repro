# Lifted preview is clipped by its ancestors

Repro for https://github.com/mpiannucci/react-native-context-menu-view/issues/181

react-native-context-menu-view 1.21.0, Expo SDK 58, React Native 0.88.2 (New Architecture).

## Run

```sh
npm install
npx expo run:ios --configuration Release
```

## Steps

Press and hold a card and watch it before the menu opens.

| Row | Expected | Actual |
| --- | --- | --- |
| 1. View (control) | The card grows on every side and casts a shadow | As expected |
| 2. View with `overflow: 'hidden'` | Same as row 1 | Top, bottom and shadow are cut off at the row's edges |
| 3. Horizontal ScrollView | Same as row 1 | Same as row 2 |
| 4. Horizontal ScrollView, `dropdownMenuMode` | Same as row 1 | Same as row 2, for a shorter time |

On the iOS 26.5 simulator the lifted card is drawn blank white. This also happens in a plain UIKit app without the library. The clipping is still visible from its edges and shadow. The screenshots are from iOS 27.2.

| Row 1 | Row 3 | Row 3 with the patch |
| --- | --- | --- |
| ![Card A lifted, not clipped](screenshots/stock-view.png) | ![Card C1 lifted, clipped at the top and bottom](screenshots/stock-scrollview.png) | ![Card C1 lifted, not clipped](screenshots/window-scrollview.png) |

## Patch

`window-container.patch` fixes rows 2 and 3 while you press and hold. The card is still clipped for a few frames while the menu closes. Row 4 stays the same, because the patch keeps the old container for `dropdownMenuMode`. Apply it and run the app again.

```sh
patch -p1 -d node_modules/react-native-context-menu-view < window-container.patch
```
