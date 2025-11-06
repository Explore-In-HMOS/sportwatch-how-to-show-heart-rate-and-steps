> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS-Wearable Index](https://github.com/Explore-In-HMOS-Wearable/hmos-index).

# How to Use Sensor in Lite Wearable Apps

This applications show that how can sensor be used for lite wearable apps. In this tutorial, the application shows the steps, heart rate and body state

# Preview

<div>
  <img src="screenshots/output.gif" width="24%" >
</div>

# Use Cases

1. Users can start the application and see the main screen as 3 sensor options
2. Users can see the step count result by using step button
3. Users can check the body state is subscribed or not by using body button
4. Users can check the heart rate by using heart rate button

# Technology

## Stack

- **Languages**: ArkTS, ArkUI
- **Frameworks**: HarmonyOS 5.1.0(18)
- **Tools**: DevEco Studio Vers 5.1.0.828SP1,
- **Libraries**: @system.sensor

## Required Permissions

- `ohos.permission.READ_HEALTH_DATA`
  > Required to provide heart rate information.
- `ohos.permission.ACTIVITY_MOTION`
  > Required to provide for activity motion.
- `ohos.permission.BODY_SENSORS`
  > Required to provide to check body state.
- `ohos.permission.HEALTH_DATA_WRITE`
  > Required to provide to check health data access.
- `ohos.permission.HEALTH_DATA_READ`
  > Required to provide to check health data access.



# Directory Structure

```
│   config.json                          
│                                        
├───js                                   
│   └───MainAbility                      
│       │   app.js
│       │
│       ├───common
│       │       body.png
│       │       heart.png
│       │       step.png
│       │
│       ├───i18n
│       │       en-US.json
│       │       zh-CN.json
│       │
│       └───pages
│           └───index
│                   index.css
│                   index.hml
│                   index.js
│
└───resources
    ├───base
    │   ├───element
    │   │       string.json
    │   │
    │   └───media
    │           icon.png
    │           icon_small.png
    │
    └───rawfile


```

# Constraints and Restrictions

## Suported Devices

  - Huawei Sport (Lite) Watch GT 4/5/6
  - Huawei Sport (Lite) GT4/5 Pro
  - Huawei Sport (Lite) Fit 3/4
  - Huawei Sport (Lite) D2
  - Huawei Sport (Lite) Ultimate

## Limitations

- Application needs to be launch on real devices to use sensor data

# License

Application is distributed under the terms of the MIT License
See the [LICENSE](/LICENSE) for more information.



