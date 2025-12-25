import React, { useState, useMemo, useEffect } from 'react';
import moment from 'moment';
import { PickerCore } from '../core/PickerCore';
import { DateTimePickerProps, WheelConfig } from '../core/types';

/**
 * DateTimePicker - Combined date and time selection
 *
 * @example
 * ```tsx
 * <DateTimePicker
 *   value={selectedDateTime}
 *   onChange={setSelectedDateTime}
 *   format="DD/MMM/YYYY"
 *   timeFormat="12"
 *   minimumDate={new Date(1900, 0, 1)}
 *   maximumDate={new Date()}
 * />
 * ```
 */
export const DateTimePicker: React.FC<DateTimePickerProps> = ({
    value,
    onChange,
    format = 'MMM/DD/YYYY', // Default US format
    timeFormat = '12',
    minimumDate,
    maximumDate,
    minuteInterval = 1,
    locale: _locale = 'en',
    theme,
    texts,
    columnWidths,
    style,
}) => {
    const [selectedDateTime, setSelectedDateTime] = useState(moment(value));

    // Update internal state when external value changes
    useEffect(() => {
        setSelectedDateTime(moment(value));
    }, [value]);

    // Generate date range based on min/max dates
    const dateRange = useMemo(() => {
        const minDate = minimumDate ? moment(minimumDate) : moment().subtract(100, 'years');
        const maxDate = maximumDate ? moment(maximumDate) : moment();

        const dates: moment.Moment[] = [];
        let current = minDate.clone();

        while (current.isSameOrBefore(maxDate, 'day')) {
            dates.push(current.clone());
            current.add(1, 'day');
        }

        return dates;
    }, [minimumDate, maximumDate]);

    // Generate formatted date strings for display
    const formattedDates = useMemo(() => {
        return dateRange.map(date => date.format(format.replace(/\//g, ' / ')));
    }, [dateRange, format]);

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

    const currentHour24 = selectedDateTime.hour();
    const currentMinute = selectedDateTime.minute();
    const isPM = currentHour24 >= 12;

    // Find closest minute based on interval
    const getClosestMinute = (minute: number) => {
        return minutes.reduce((prev, curr) => {
            return Math.abs(curr - minute) < Math.abs(prev - minute) ? curr : prev;
        });
    };

    // Convert to 12-hour format if needed
    const getCurrentDisplayHour = () => {
        if (timeFormat === '24') {
            return currentHour24;
        } else {
            const hour12 = selectedDateTime.format('h');
            return parseInt(hour12);
        }
    };

    // Get current date formatted string
    const currentDateFormatted = selectedDateTime.format(format.replace(/\//g, ' / '));

    // Handle date change
    const handleDateChange = (_dateStr: string | number, index: number) => {
        const newDate = dateRange[index];
        if (newDate) {
            const newDateTime = newDate.clone()
                .hour(selectedDateTime.hour())
                .minute(selectedDateTime.minute())
                .second(selectedDateTime.second());

            setSelectedDateTime(newDateTime);
            onChange(newDateTime.toDate());
        }
    };

    // Handle hour change
    const handleHourChange = (_hour: string | number, index: number) => {
        const newDateTime = selectedDateTime.clone();
        let newHour = hours[index];

        if (timeFormat === '12') {
            // Convert to 24-hour format
            if (newHour === 12) {
                newHour = isPM ? 12 : 0;
            } else {
                newHour = isPM ? newHour + 12 : newHour;
            }
        }

        newDateTime.hour(newHour);
        setSelectedDateTime(newDateTime);
        onChange(newDateTime.toDate());
    };

    // Handle minute change
    const handleMinuteChange = (_minute: string | number, index: number) => {
        const newDateTime = selectedDateTime.clone();
        newDateTime.minute(minutes[index]);
        setSelectedDateTime(newDateTime);
        onChange(newDateTime.toDate());
    };

    // Handle AM/PM change (only for 12-hour format)
    const handleAMPMChange = (_ampmValue: string | number, index: number) => {
        const newDateTime = selectedDateTime.clone();
        const newIsPM = index === 1;

        if (newIsPM && currentHour24 < 12) {
            newDateTime.add(12, 'hours');
        } else if (!newIsPM && currentHour24 >= 12) {
            newDateTime.subtract(12, 'hours');
        }

        setSelectedDateTime(newDateTime);
        onChange(newDateTime.toDate());
    };

    // Calculate date column width based on format - increased to ensure full text display
    const dateWidth = columnWidths?.date || Math.max(120, format.length * 15 + 40);

    // Build date wheel (single column)
    const dateWheel: WheelConfig = {
        data: formattedDates,
        selectedValue: currentDateFormatted,
        onValueChange: handleDateChange,
        width: dateWidth,
        fixedWidth: false,
        textAlign: 'center',
    };

    // Build time wheels
    const timeWheels: WheelConfig[] = [
        {
            data: hours,
            selectedValue: getCurrentDisplayHour(),
            onValueChange: handleHourChange,
            width: columnWidths?.hour || 45,
            fixedWidth: false,
            textAlign: 'center',
        },
        {
            data: minutes,
            selectedValue: getClosestMinute(currentMinute),
            onValueChange: handleMinuteChange,
            width: columnWidths?.minute || 45,
            fixedWidth: false,
            textAlign: 'center',
        },
    ];

    // Add AM/PM wheel for 12-hour format
    if (timeFormat === '12') {
        timeWheels.push({
            data: ampm,
            selectedValue: isPM ? pmLabel : amLabel,
            onValueChange: handleAMPMChange,
            width: columnWidths?.ampm || 45,
            fixedWidth: false,
            textAlign: 'center',
        });
    }

    // Combine date and time wheels
    const wheels = [dateWheel, ...timeWheels];

    return <PickerCore wheels={wheels} theme={theme} style={style} />;
};
