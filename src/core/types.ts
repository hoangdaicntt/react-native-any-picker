import { ViewStyle } from 'react-native';

/**
 * Theme configuration for customizing picker appearance
 */
export interface ThemeConfig {
    colors?: {
        text?: string;
        border?: string;
        indicator?: string;
        background?: string;
    };
    fonts?: {
        size?: {
            xl?: number;
            lg?: number;
            base?: number;
            sm?: number;
        };
        family?: string;
    };
}

/**
 * Configuration for a single wheel in the picker
 */
export interface WheelConfig {
    data: (string | number)[];
    selectedValue: string | number;
    onValueChange: (value: string | number, index: number) => void;
    width?: number;
    fixedWidth?: boolean;
    textAlign?: 'left' | 'center' | 'right';
}

/**
 * Props for PickerWheel component
 */
export interface PickerWheelProps {
    data: (string | number)[];
    selectedValue: string | number;
    onValueChange: (value: string | number, index: number) => void;
    theme?: ThemeConfig;
    width?: number;
    fixedWidth?: boolean;
    textAlign?: 'left' | 'center' | 'right';
    columnIndex?: number;
    totalColumns?: number;
}

/**
 * Props for PickerCore component
 */
export interface PickerCoreProps {
    wheels: WheelConfig[];
    theme?: ThemeConfig;
    style?: ViewStyle;
}

/**
 * Props for SelectPicker component
 */
export interface SelectPickerProps<T = any> {
    items: Array<{ label: string; value: T }>;
    value: T;
    onChange: (value: T) => void;
    placeholder?: string;
    theme?: ThemeConfig;
    style?: ViewStyle;
}

/**
 * Props for DatePicker component
 */
export interface DatePickerProps {
    value: Date;
    onChange: (date: Date) => void;
    format?: string;
    minimumDate?: Date;
    maximumDate?: Date;
    locale?: string;
    texts?: {
        months?: string[];
    };
    columnWidths?: {
        month?: number;
        day?: number;
        year?: number;
    };
    theme?: ThemeConfig;
    style?: ViewStyle;
}

/**
 * Props for TimePicker component
 */
export interface TimePickerProps {
    value: Date;
    onChange: (date: Date) => void;
    timeFormat?: '12' | '24';
    minuteInterval?: number;
    texts?: {
        am?: string;
        pm?: string;
    };
    columnWidths?: {
        hour?: number;
        minute?: number;
        ampm?: number;
    };
    theme?: ThemeConfig;
    style?: ViewStyle;
}

/**
 * Props for DateTimePicker component
 */
export interface DateTimePickerProps {
    value: Date;
    onChange: (date: Date) => void;
    format?: string; // e.g., "DD/MMM/YYYY", "MMM/DD/YYYY" for date portion
    timeFormat?: '12' | '24'; // Time display format
    minimumDate?: Date;
    maximumDate?: Date;
    minuteInterval?: number;
    locale?: string;
    theme?: ThemeConfig;
    texts?: {
        months?: string[];
        am?: string;
        pm?: string;
    };
    columnWidths?: {
        date?: number;
        hour?: number;
        minute?: number;
        ampm?: number;
    };
    style?: ViewStyle;
}
