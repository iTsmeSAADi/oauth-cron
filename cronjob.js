const cron = require("node-cron");
const fs = require('fs')
const path = require('path')

// understanding cron stars
// 6. Days of week (0-6) // 0 = Sunday && 6 = Saturday
// 5. Numbers of months within a year (1-12) // 1 = January && 12 = December
// 4. Number of days within a month (1-31) // 1 = first day && 31 = 31st day
// 3. Number of hours within a 24hr timelapse (0-23) // 0 = 12AM Midnight && 23 = 12PM Noon
// 2. Number of minutes within an hour (0-60) // 0 = first minute && 60 = last minute
// [MOSTLY ONLY 5 STARS ARE USED AND NOT 6 DUE TO 6TH STAR FOR FREQUENT 'SECOND BASED' EXECUTIONS]
// 1. Number of seconds within an minute (0-60) // 0 = first second && 60 = last second

// understanding the values
// 1. simple digits // 1, 2, 30... etc
// 2. Division of the star by some digit // star*/30, star*/2... etc
// 3. Range of digits // 0-18, 1-7... etc

// cron.schedule('* 22 2 3 4 5', () => {
//     console.log('execute!')
// })

// cron.schedule('* * * * * *', () => {
//     console.log('EVERY SECOND EXECUTION')
// })

// cron.schedule('* * * * *', () => {
//     console.log('EVERY MINUTE EXECUTION')
// })

// cron.schedule('*/5 * * * *', () => {
//     console.log('EVERY 5 MINUTES EXECUTION')
// })

// cron.schedule('0 * * * *', () => {
//     console.log('EVERY HOUR EXECUTION')
// })

// cron.schedule('0 */2 * * *', () => {
//     console.log('EVERY 2 HOURS EXECUTION')
// })

// cron.schedule('0 9 * * *', () => {
//     console.log('EVERYDAY AT 9AM')
// })

// cron.schedule('0 0 * * *', () => {
//     console.log('EVERYDAY AT 12AM')
// })

// cron.schedule('0 23 * * *', () => {
//     console.log('EVERYDAY AT 12PM')
// })

// cron.schedule('0 0 * * 0', () => {
//     console.log('EVERYDAY SUNDAY AT 12AM')
// })

// cron.schedule('0 0 * * 1', () => {
//     console.log('EVERYDAY MONDAY AT 12AM')
// })

// cron.schedule('0 0 1 * *', () => {
//     console.log('EVERY FIRST DATE OF THE MONTH AT 12AM')
// })

// cron.schedule('0 0 15 * *', () => {
//     console.log('EVERY 15TH DATE OF THE MONTH AT 12AM')
// })

// cron.schedule('0 0 1 1 *', () => {
//     console.log('FIRST DATE OF EVERY JANUARY AT 12AM')
// })

// cron.schedule('*/30 9-17 * * 1-5', () => {
//     console.log('EVERY HALF HOUR BETWEEN 9AM TO 5PM OF EVERY MONTH BETWEEN MONDAY TO FRIDAY')
// })

const sourceFolder = path.join(__dirname, 'data')
const backupFolder = path.join(__dirname, 'backup')

cron.schedule('* * * * *', () => {
    const timeTag = new Date().toISOString().replace(/[.:]/g, `-`)
    const destinationFolder = path.join(backupFolder, `backup-${timeTag}`)
    fs.cp(sourceFolder, destinationFolder, {recursive: true}, (err) => {
        if(err) return console.log('Backup failed!')
            console.log('Backup created!')
    })
})

// A lot of other cronjob events and methods available at https://nodecron.com

// Examples:

// CONTROLLED SCHEDULE
// const task1 = cron.schedule('', () => {})
// task1.start()
// task1.stop()
// task1.destroy()

// CONTROLLED CRON TASK FOR LATER USES
// const task2 = cron.createTask('', () => {})
// task2.start()
// task2.stop()
// task2.destroy()

// VALIDATE CRON EXPRESSION - TRUE/FALSE

// cron.validate('* * 12 * 1-3', () => {}) // true
// cron.validate('invalid', () => {}) // false


// SCHEDULE BASED ON SPECIFIC TIMEZONE

cron.schedule("* 1 * 11 1-5", () => {

}, {

    timezone: 'America/Sao_Paulo'
})

// LIMIT MAX EXECUTION FOR A CERTAIN STOP

cron.schedule("* * * * *", () => {

}, {

    maxExecutions: 5
})

// CREATE A TASK AND EXECUTE IT IMMEDIATLY WITHOUT ANY SCHEDULE RESTRICTION WHEN NECESSARY

// const task3 = cron.createTask("", () => {

// })

// task3.execute()

// GET THE EXECUTION STATUS OF THE TASK

// const task4 = cron.createTask("", () => {})

// task4.getStatus() // running, idle, stopped


// TASK EVENT BASED HANDLING

// const task5 = cron.createTask('* 1 * 2-10 1-5', () => {

// })

// task5.on('execution:started', (cntx) => {
//     console.log(cntx.date, cntx.execution?.reason)
// })

// task5.on('execution:finished', (cntx) => {
//     console.log(cntx.execution?.result)
// })

// task5.on('execution:failed', (cntx) => {
//     console.log(cntx.execution?.error?.message)
// })

// task5.on('execution:maxReached', (cntx) => {
//     console.log(cntx.execution?.id)
// })