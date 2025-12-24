import React, { useState, useMemo } from 'react';
import { PickerCore } from '../core/PickerCore';
import { SelectPickerProps, WheelConfig } from '../core/types';

/**
 * SelectPicker - Generic picker for selecting from a list of items
 * 
 * @example
 * ```tsx
 * const items = [
 *   { label: 'Option 1', value: 1 },
 *   { label: 'Option 2', value: 2 },
 *   { label: 'Option 3', value: 3 },
 * ];
 * 
 * <SelectPicker
 *   items={items}
 *   value={selectedValue}
 *   onValueChange={setSelectedValue}
 * />
 * ```
 */
export const SelectPicker = <T extends any = any>({
    items,
    value,
    onValueChange,
    placeholder,
    theme,
    style,
}: SelectPickerProps<T>) => {
    const [selectedValue, setSelectedValue] = useState(value);

    // Extract labels for display
    const labels = useMemo(() => {
        return items.map(item => item.label);
    }, [items]);

    // Find current selected label
    const selectedLabel = useMemo(() => {
        const item = items.find(i => i.value === selectedValue);
        return item ? item.label : (placeholder || labels[0] || '');
    }, [items, selectedValue, placeholder, labels]);

    // Handle value change
    const handleValueChange = (_label: string | number, index: number) => {
        const item = items[index];
        if (item) {
            setSelectedValue(item.value);
            onValueChange(item.value);
        }
    };

    // Configure wheel
    const wheels: WheelConfig[] = [
        {
            data: labels,
            selectedValue: selectedLabel,
            onValueChange: handleValueChange,
            width: undefined, // Auto width based on content
            fixedWidth: false,
            textAlign: 'center',
        },
    ];

    return <PickerCore wheels={wheels} theme={theme} style={style} />;
};
