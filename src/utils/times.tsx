'use client';
import moment from 'moment';
import "moment/locale/vi";

export const handdleTimeDot = (times: string) => {
    const currentModeTime = moment(times).format("LL");
    const timeDot = currentModeTime.split(' ')[0] + '.' + currentModeTime.split(' ')[2] + '.' + currentModeTime.split(' ')[4];
    return timeDot;
}