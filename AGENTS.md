# How To Show Heart Rate And Steps

SportWatch codelab that reads the step counter, heart rate and on-body state with the `@system.sensor` module. One page with three buttons; each subscribes to one sensor and unsubscribes the other two. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch (Lite Wearable), `deviceType: ["liteWearable"]` in `config.json` |
| Language | JavaScript with HML and CSS (lite JS framework). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | HarmonyOS 5.1.0(18), compatible (`build-profile.json5`) |
| System modules | `@system.sensor`: `subscribeStepCounter`, `subscribeHeartRate`, `subscribeOnBodyState`, `getOnBodyState` and their unsubscribe calls |
| Permissions | `entry/src/main/config.json`: `ohos.permission.ACTIVITY_MOTION` (steps), `ohos.permission.READ_HEALTH_DATA` (heart rate), `ohos.permission.BODY_SENSORS` (on-body state), `ohos.permission.HEALTH_DATA_READ`, `ohos.permission.HEALTH_DATA_WRITE`. Declare only what the code uses |
| Tested on | Huawei Watch GT 4/5/6, GT 4/5 Pro, Watch Fit 3/4, Watch D2, Watch Ultimate |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | App and module config: bundle name, device type, abilities, permissions |
| `entry/src/main/js/MainAbility/pages/index/index.js` | Sensor subscribe and unsubscribe logic |
| `entry/src/main/js/MainAbility/pages/index/index.hml`, `index.css` | Layout and style for the round screen |
| `entry/src/main/js/MainAbility/i18n/` | `en-US.json`, `zh-CN.json` strings |
| `entry/src/main/js/MainAbility/common/` | Button icons |

## Build and run

1. Open the repository root in DevEco Studio 5.1 or later and let it sync.
2. UI work: open `pages/index/index.hml` and use the Previewer. It has no sensor data.
3. Sensor values need a physical SportWatch with developer mode. Signing and device setup: [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).
4. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools.

## Conventions

- Lite JS only: `@system.*` modules, no `@kit.*` or `@ohos.*` imports, no ArkUI components.
- Call the matching `unsubscribe*` before switching sensors or leaving the page; subscriptions keep the sensor running.
- Write "SportWatch" in this repo, not "Lite Wearable". Keep `liteWearable` in `config.json` and `lite_wearable` in the bundle name: they are identifiers.
- Write "HarmonyOS", never "HarmonyOS NEXT" or "Harmony OS".
- The first line of `README.md` is the catalog index note; keep it first.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.
