import React, { useState, useMemo } from 'react';
import { PickerCore } from '../core/PickerCore';
import { DatePickerProps, WheelConfig } from '../core/types';

/**
 * DatePicker - Date selection with three wheels (month, day, year)
 * 
 * @example
 * ```tsx
 * <DatePicker
 *   value={selectedDate}
 *   onValueChange={setSelectedDate}
 *   minimumDate={new Date(1900, 0, 1)}
 *   maximumDate={new Date()}
 * />
 * ```
 */
export const DatePicker: React.FC<DatePickerProps> = ({
    value,
    onValueChange,
    minimumDate,
    maximumDate,
    locale: _locale = 'en',
    theme,
    texts,
    style,
}) => {
    const [selectedDate, setSelectedDate] = useState(new Date(value));

    // Generate month names (use custom or default)
    const months = useMemo(() => {
        if (texts?.months && texts.months.length === 12) {
            return texts.months;
        }
        // Default English month names
        return [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
    }, [texts?.months]);

    // Generate years array
    const years = useMemo(() => {
        const currentYear = new Date().getFullYear();
        const minYear = minimumDate ? minimumDate.getFullYear() : currentYear - 100;
        const maxYear = maximumDate ? maximumDate.getFullYear() : currentYear;

        const yearList: number[] = [];
        for (let year = maxYear; year >= minYear; year--) {
            yearList.push(year);
        }
        return yearList;
    }, [minimumDate, maximumDate]);

    // Get days in current month
    const daysInMonth = useMemo(() => {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth();
        const days = new Date(year, month + 1, 0).getDate();
        return Array.from({ length: days }, (_, i) => i + 1);
    }, [selectedDate]);

    // Current values
    const currentMonth = selectedDate.getMonth();
    const currentDay = selectedDate.getDate();
    const currentYear = selectedDate.getFullYear();

    // Handle month change
    const handleMonthChange = (_monthName: string | number, index: number) => {
        const newDate = new Date(selectedDate);
        newDate.setMonth(index);

        // Ensure day is valid for new month
        const daysInNewMonth = new Date(newDate.getFullYear(), index + 1, 0).getDate();
        if (newDate.getDate() > daysInNewMonth) {
            newDate.setDate(daysInNewMonth);
        }

        setSelectedDate(newDate);
        onValueChange(newDate);
    };

    // Handle day change
    const handleDayChange = (_day: string | number, index: number) => {
        const newDate = new Date(selectedDate);
        newDate.setDate(index + 1);
        setSelectedDate(newDate);
        onValueChange(newDate);
    };

    // Handle year change
    const handleYearChange = (_year: string | number, index: number) => {
        const newDate = new Date(selectedDate);
        newDate.setFullYear(years[index]);

        // Ensure day is valid for new year (leap year check)
        const daysInNewMonth = new Date(years[index], newDate.getMonth() + 1, 0).getDate();
        if (newDate.getDate() > daysInNewMonth) {
            newDate.setDate(daysInNewMonth);
        }

        setSelectedDate(newDate);
        onValueChange(newDate);
    };

    // Estimate width based on longest month name
    const longestMonth = months.reduce((a, b) => a.length > b.length ? a : b, '');
    const monthWidth = longestMonth.length * 11 + 16;

    // Configure wheels
    const wheels: WheelConfig[] = [
        {
            data: months,
            selectedValue: months[currentMonth],
            onValueChange: handleMonthChange,
            width: monthWidth,
            fixedWidth: false,
            textAlign: 'center',
        },
        {
            data: daysInMonth,
            selectedValue: currentDay,
            onValueChange: handleDayChange,
            width: 50,
            fixedWidth: false,
            textAlign: 'center',
        },
        {
            data: years,
            selectedValue: currentYear,
            onValueChange: handleYearChange,
            width: 70,
            fixedWidth: false,
            textAlign: 'center',
        },
    ];

    return <PickerCore wheels={wheels} theme={theme} style={style} />;
};
