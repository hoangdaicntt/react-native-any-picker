import React, { useState, useMemo, useEffect } from 'react';
import moment from 'moment';
import { PickerCore } from '../core/PickerCore';
import { TimePickerProps, WheelConfig } from '../core/types';

/**
 * TimePicker - Time selection with 12-hour or 24-hour format
 * 
 * @example
 * ```tsx
 * // 12-hour format
 * <TimePicker
 *   value={selectedTime}
 *   onChange={setSelectedTime}
 *   timeFormat="12"
 * />
 * 
 * // 24-hour format
 * <TimePicker
 *   value={selectedTime}
 *   onChange={setSelectedTime}
 *   timeFormat="24"
 * />
 * ```
 */
export const TimePicker: React.FC<TimePickerProps> = ({
    value,
    onChange,
    timeFormat = '12',
    minuteInterval = 1,
    theme,
    texts,
    style,
}) => {
    const [selectedTime, setSelectedTime] = useState(moment(value));

    // Update internal state when external value changes
    useEffect(() => {
        setSelectedTime(moment(value));
    }, [value]);

    // Generate hours based on format
    const hours = useMemo(() => {
        if (timeFormat === '24') {
            return Array.from({ length: 24 }, (_, i) => i);
        } else {
            // 12-hour format: 12, 1, 2, ..., 11
            return Array.from({ length: 12 }, (_, i) => i === 0 ? 12 : i);
        }
    }, [timeFormat]);

    // Generate minutes based on interval
    const minutes = useMemo(() => {
        const minuteList: number[] = [];
        for (let i = 0; i < 60; i += minuteInterval) {
            minuteList.push(i);
        }
        return minuteList;
    }, [minuteInterval]);

    // AM/PM labels
    const amLabel = texts?.am || 'AM';
    const pmLabel = texts?.pm || 'PM';
    const ampm = [amLabel, pmLabel];

    // Get current values
    const currentHour24 = selectedTime.hour();
    const currentMinute = selectedTime.minute();

    // Convert to 12-hour format if needed
    const getCurrentDisplayHour = () => {
        if (timeFormat === '24') {
            return currentHour24;
        } else {
            const hour12 = selectedTime.format('h');
            return parseInt(hour12);
        }
    };

    const isPM = currentHour24 >= 12;

    // Find closest minute based on interval
    const getClosestMinute = (minute: number) => {
        return minutes.reduce((prev, curr) => {
            return Math.abs(curr - minute) < Math.abs(prev - minute) ? curr : prev;
        });
    };

    // Handle hour change
    const handleHourChange = (_hour: string | number, index: number) => {
        const newTime = selectedTime.clone();
        let newHour = hours[index];

        if (timeFormat === '12') {
            // Convert to 24-hour format
            if (newHour === 12) {
                newHour = isPM ? 12 : 0;
            } else {
                newHour = isPM ? newHour + 12 : newHour;
            }
        }

        newTime.hour(newHour);
        setSelectedTime(newTime);
        onChange(newTime.toDate());
    };

    // Handle minute change
    const handleMinuteChange = (_minute: string | number, index: number) => {
        const newTime = selectedTime.clone();
        newTime.minute(minutes[index]);
        setSelectedTime(newTime);
        onChange(newTime.toDate());
    };

    // Handle AM/PM change (only for 12-hour format)
    const handleAMPMChange = (_ampmValue: string | number, index: number) => {
        const newTime = selectedTime.clone();
        const newIsPM = index === 1;

        if (newIsPM && currentHour24 < 12) {
            newTime.add(12, 'hours');
        } else if (!newIsPM && currentHour24 >= 12) {
            newTime.subtract(12, 'hours');
        }

        setSelectedTime(newTime);
        onChange(newTime.toDate());
    };

    // Configure wheels based on format
    const wheels: WheelConfig[] = [
        {
            data: hours,
            selectedValue: getCurrentDisplayHour(),
            onValueChange: handleHourChange,
            width: 60,
            fixedWidth: false,
            textAlign: 'center',
        },
        {
            data: minutes,
            selectedValue: getClosestMinute(currentMinute),
            onValueChange: handleMinuteChange,
            width: 60,
            fixedWidth: false,
            textAlign: 'center',
        },
    ];

    // Add AM/PM wheel for 12-hour format
    if (timeFormat === '12') {
        wheels.push({
            data: ampm,
            selectedValue: isPM ? pmLabel : amLabel,
            onValueChange: handleAMPMChange,
            width: 60,
            fixedWidth: false,
            textAlign: 'center',
        });
    }

    return <PickerCore wheels={wheels} theme={theme} style={style} />;
};
