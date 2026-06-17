#!/usr/bin/env node
const sensorReadings = [23.4, 22.9, 24.1, 23.8];
const sum = sensorReadings.reduce((acc, val) => acc + val, 0);
const average = sum / sensorReadings.length;
console.log(`Readings: ${sensorReadings}`);
console.log(`Average: ${average.toFixed(2)}`);

const robot = { name: 'Robo1', year: 2025, sensors: ['ultrasonic','infrared','temperature'] };
robot.status = 'operational';
console.log('Robot details:');
for (const [key,val] of Object.entries(robot)) console.log(`${key}: ${val}`);
