import React, { useState, useMemo } from 'react';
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
 *   onValueChange={setSelectedTime}
 *   format="12"
 * />
 * 
 * // 24-hour format
 * <TimePicker
 *   value={selectedTime}
 *   onValueChange={setSelectedTime}
 *   format="24"
 * />
 * ```
 */
export const TimePicker: React.FC<TimePickerProps> = ({
    value,
    onValueChange,
    format = '12',
    minuteInterval = 1,
    theme,
    texts,
    style,
}) => {
    const [selectedTime, setSelectedTime] = useState(new Date(value));

    // Generate hours based on format
    const hours = useMemo(() => {
        if (format === '24') {
            return Array.from({ length: 24 }, (_, i) => i);
        } else {
            // 12-hour format: 12, 1, 2, ..., 11
            return Array.from({ length: 12 }, (_, i) => i === 0 ? 12 : i);
        }
    }, [format]);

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
    const currentHour24 = selectedTime.getHours();
    const currentMinute = selectedTime.getMinutes();

    // Convert to 12-hour format if needed
    const getCurrentDisplayHour = () => {
        if (format === '24') {
            return currentHour24;
        } else {
            if (currentHour24 === 0) return 12;
            if (currentHour24 > 12) return currentHour24 - 12;
            return currentHour24;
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
        const newDate = new Date(selectedTime);
        let newHour = hours[index];

        if (format === '12') {
            // Convert to 24-hour format
            if (newHour === 12) {
                newHour = isPM ? 12 : 0;
            } else {
                newHour = isPM ? newHour + 12 : newHour;
            }
        }

        newDate.setHours(newHour);
        setSelectedTime(newDate);
        onValueChange(newDate);
    };

    // Handle minute change
    const handleMinuteChange = (_minute: string | number, index: number) => {
        const newDate = new Date(selectedTime);
        newDate.setMinutes(minutes[index]);
        setSelectedTime(newDate);
        onValueChange(newDate);
    };

    // Handle AM/PM change (only for 12-hour format)
    const handleAMPMChange = (_ampmValue: string | number, index: number) => {
        const newDate = new Date(selectedTime);
        let hour = newDate.getHours();
        const newIsPM = index === 1;

        if (newIsPM && hour < 12) {
            hour += 12;
        } else if (!newIsPM && hour >= 12) {
            hour -= 12;
        }

        newDate.setHours(hour);
        setSelectedTime(newDate);
        onValueChange(newDate);
    };

    // Configure wheels based on format
    const wheels: WheelConfig[] = [
        {
            data: hours,
            selectedValue: getCurrentDisplayHour(),
            onValueChange: handleHourChange,
            width: 80,
            fixedWidth: true,
            textAlign: 'center',
        },
        {
            data: minutes,
            selectedValue: getClosestMinute(currentMinute),
            onValueChange: handleMinuteChange,
            width: 80,
            fixedWidth: true,
            textAlign: 'center',
        },
    ];

    // Add AM/PM wheel for 12-hour format
    if (format === '12') {
        wheels.push({
            data: ampm,
            selectedValue: isPM ? pmLabel : amLabel,
            onValueChange: handleAMPMChange,
            width: 80,
            fixedWidth: true,
            textAlign: 'center',
        });
    }

    return <PickerCore wheels={wheels} theme={theme} style={style} />;
};
