import { ViewStyle, TextStyle } from 'react-native';

/**
 * Theme configuration for picker styling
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
 * Configuration for a single picker wheel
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
    indicatorStyle?: ViewStyle;
}

/**
 * Props for SelectPicker component
 */
export interface SelectPickerProps<T = any> {
    items: Array<{ label: string; value: T }>;
    value: T;
    onValueChange: (value: T) => void;
    placeholder?: string;
    theme?: ThemeConfig;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

/**
 * Props for DatePicker component
 */
export interface DatePickerProps {
    value: Date;
    onValueChange: (date: Date) => void;
    minimumDate?: Date;
    maximumDate?: Date;
    locale?: string;
    theme?: ThemeConfig;
    texts?: {
        months?: string[];
    };
    style?: ViewStyle;
}

/**
 * Props for TimePicker component
 */
export interface TimePickerProps {
    value: Date;
    onValueChange: (date: Date) => void;
    format?: '12' | '24';
    minuteInterval?: number;
    theme?: ThemeConfig;
    texts?: {
        am?: string;
        pm?: string;
    };
    style?: ViewStyle;
}
