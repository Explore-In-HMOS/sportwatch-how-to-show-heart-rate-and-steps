import  sensor  from "@system.sensor"

export default {
    data: {
        sensorResult: '---'
    },

    subscribeStepCounter() {

        this.unsubscribeHeartRate();
        this.unsubscribeOnBodyState();

        const subscribeOptions = {
            success: (ret) => {
                console.info(`Step counter data: steps=${ret.steps}`);
                this.sensorResult = `Steps: ${ret.steps}`;
            },
            fail: (data, code) => {
                console.error(`Step counter failed. Code: ${code}, data: ${data}`);
                this.sensorResult = `Error: ${code} - ${data}`;
            }
        };
        sensor.subscribeStepCounter(subscribeOptions);
    },

    subscribeHeartRate() {

        this.unsubscribeStepCounter();
        this.unsubscribeOnBodyState();

        const subscribeOptions = {
            success: (ret) => {
                console.info(`Heart rate data: heartRate=${ret.heartRate}`);
                this.sensorResult = `Heart Rate: ${ret.heartRate}`;
            },
            fail: (data, code) => {
                console.error(`Heart rate failed. Code: ${code}, data: ${data}`);
                this.sensorResult = `Error: ${code} - ${data}`;
            }
        };
        sensor.subscribeHeartRate(subscribeOptions);
    },

    subscribeOnBodyState() {

        this.unsubscribeStepCounter();
        this.unsubscribeHeartRate();

        const subscribeOptions = {
            success: (ret) => {
                console.info(`On body state data: value=${ret.value}`);
                this.sensorResult = `On Body: ${ret.value}`;
            },
            fail: (data, code) => {
                console.error(`On body state failed. Code: ${code}, data: ${data}`);
                this.sensorResult = `Error: ${code} - ${data}`;
            }
        };
        sensor.subscribeOnBodyState(subscribeOptions);
    },

    getOnBodyState() {
        const getOptions = {
            success: (ret) => {
                console.info(`Get on body state: value=${ret.value}`);
                this.sensorResult = `On Body: ${ret.value}`;
            },
            fail: (data, code) => {
                console.error(`Get on body state failed. Code: ${code}, data: ${data}`);
                this.sensorResult = `Error: ${code} - ${data}`;
            }
        };
        sensor.getOnBodyState(getOptions);
    },

    unsubscribeStepCounter() {
        sensor.unsubscribeStepCounter();
    },

    unsubscribeHeartRate() {
        sensor.unsubscribeHeartRate();
    },

    unsubscribeOnBodyState() {
        sensor.unsubscribeOnBodyState();
    },
};
