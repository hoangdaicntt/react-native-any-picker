import React, { useState, useMemo, useEffect } from 'react';
import moment from 'moment';
import { PickerCore } from '../core/PickerCore';
import { DatePickerProps, WheelConfig } from '../core/types';

/**
 * Parse format string and extract column configuration
 * Format examples: "DD/MMM/YYYY", "MMM/DD/YYYY", "YYYY/MM/DD"
 */
const parseFormat = (format: string) => {
    const parts = format.split('/');
    return parts.map(part => {
        const trimmed = part.trim();
        if (trimmed.startsWith('D')) return { type: 'day' as const, token: trimmed };
        if (trimmed.startsWith('M')) return { type: 'month' as const, token: trimmed };
        if (trimmed.startsWith('Y')) return { type: 'year' as const, token: trimmed };
        return null;
    }).filter(Boolean) as Array<{ type: 'day' | 'month' | 'year'; token: string }>;
};

/**
 * DatePicker - Date selection with configurable format
 * 
 * @example
 * ```tsx
 * <DatePicker
 *   value={selectedDate}
 *   onChange={setSelectedDate}
 *   format="DD/MMM/YYYY"
 *   minimumDate={new Date(1900, 0, 1)}
 *   maximumDate={new Date()}
 * />
 * ```
 */
export const DatePicker: React.FC<DatePickerProps> = ({
    value,
    onChange,
    format = 'MMM/DD/YYYY', // Default US format
    minimumDate,
    maximumDate,
    locale: _locale = 'en',
    theme,
    texts,
    style,
}) => {
    const [selectedDate, setSelectedDate] = useState(moment(value));

    // Update internal state when external value changes
    useEffect(() => {
        setSelectedDate(moment(value));
    }, [value]);

    // Parse format string to determine column configuration
    const columns = useMemo(() => parseFormat(format), [format]);

    // Generate month names (use custom or default)
    const months = useMemo(() => {
        if (texts?.months && texts.months.length === 12) {
            return texts.months;
        }
        // Default month names from moment
        return moment.months();
    }, [texts?.months]);

    // Generate years array
    const years = useMemo(() => {
        const currentYear = moment().year();
        const minYear = minimumDate ? moment(minimumDate).year() : currentYear - 100;
        const maxYear = maximumDate ? moment(maximumDate).year() : currentYear;

        const yearList: number[] = [];
        for (let year = maxYear; year >= minYear; year--) {
            yearList.push(year);
        }
        return yearList;
    }, [minimumDate, maximumDate]);

    // Get days in current month
    const daysInMonth = useMemo(() => {
        const days = selectedDate.daysInMonth();
        return Array.from({ length: days }, (_, i) => i + 1);
    }, [selectedDate.format('YYYY-MM')]);

    // Handle column value change
    const handleColumnChange = (columnType: 'day' | 'month' | 'year', _value: string | number, index: number) => {
        const newDate = selectedDate.clone();

        switch (columnType) {
            case 'month':
                newDate.month(index);
                // Ensure day is valid for new month
                if (newDate.date() > newDate.daysInMonth()) {
                    newDate.date(newDate.daysInMonth());
                }
                break;
            case 'day':
                newDate.date(index + 1);
                break;
            case 'year':
                newDate.year(years[index]);
                // Ensure day is valid for new year (leap year check)
                if (newDate.date() > newDate.daysInMonth()) {
                    newDate.date(newDate.daysInMonth());
                }
                break;
        }

        setSelectedDate(newDate);
        onChange(newDate.toDate());
    };

    // Build wheels based on format configuration
    const wheels: WheelConfig[] = columns.map(({ type, token }) => {
        switch (type) {
            case 'month': {
                // Determine month display format based on token
                let monthData: (string | number)[];

                if (token === 'MMMM') {
                    // Full month names (January, February, etc.)
                    monthData = months;
                } else if (token === 'MMM') {
                    // Abbreviated month names (Jan, Feb, etc.)
                    monthData = months.map(m => m.substring(0, 3));
                } else if (token === 'MM') {
                    // Two-digit month numbers with leading zero (01-12)
                    monthData = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
                } else {
                    // token === 'M' - Single digit month numbers (1-12)
                    monthData = Array.from({ length: 12 }, (_, i) => i + 1);
                }

                // Calculate width based on longest item
                const longestItem = monthData.reduce((a, b) =>
                    String(a).length > String(b).length ? a : b, monthData[0]
                );
                const monthWidth = String(longestItem).length * 11 + 16;

                return {
                    data: monthData,
                    selectedValue: monthData[selectedDate.month()],
                    onValueChange: (val, idx) => handleColumnChange('month', val, idx),
                    width: monthWidth,
                    fixedWidth: false,
                    textAlign: 'center',
                };
            }
            case 'day': {
                // Show days with or without leading zero based on token
                const dayData = token === 'DD'
                    ? daysInMonth.map(d => String(d).padStart(2, '0'))
                    : daysInMonth;

                const currentDayDisplay = token === 'DD'
                    ? String(selectedDate.date()).padStart(2, '0')
                    : selectedDate.date();

                return {
                    data: dayData,
                    selectedValue: currentDayDisplay,
                    onValueChange: (val, idx) => handleColumnChange('day', val, idx),
                    width: 50,
                    fixedWidth: false,
                    textAlign: 'center',
                };
            }
            case 'year': {
                // Show full year or 2-digit year based on token
                const yearData = token === 'YY'
                    ? years.map(y => String(y).substring(2))
                    : years;

                const currentYearDisplay = token === 'YY'
                    ? String(selectedDate.year()).substring(2)
                    : selectedDate.year();

                return {
                    data: yearData,
                    selectedValue: currentYearDisplay,
                    onValueChange: (val, idx) => handleColumnChange('year', val, idx),
                    width: token === 'YY' ? 50 : 70,
                    fixedWidth: false,
                    textAlign: 'center',
                };
            }
        }
    });

    return <PickerCore wheels={wheels} theme={theme} style={style} />;
};
