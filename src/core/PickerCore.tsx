import React from 'react';
import { View, ViewStyle } from 'react-native';
import { PickerWheel } from './PickerWheel';
import { PickerCoreProps } from './types';
import { sharedStyles } from '../utils/styles';
import { DEFAULT_COLORS } from '../utils/constants';

/**
 * PickerCore - Core component that renders multiple picker wheels with selection indicator
 * Provides the foundation for all picker variants (select, date, time)
 */
export const PickerCore: React.FC<PickerCoreProps> = ({
    wheels,
    theme,
    style,
    indicatorStyle,
}) => {
    // Get theme colors with defaults
    const borderColor = theme?.colors?.border || DEFAULT_COLORS.border;
    const indicatorColor = theme?.colors?.indicator || DEFAULT_COLORS.indicator;
    const backgroundColor = theme?.colors?.background || DEFAULT_COLORS.background;

    // Build selection indicator style
    const selectionIndicatorStyle: ViewStyle = {
        ...sharedStyles.selectionIndicator,
        borderColor,
        backgroundColor: indicatorColor,
        ...indicatorStyle,
    };

    return (
        <View style={[sharedStyles.pickerContainer, { backgroundColor }, style]}>
            {wheels.map((wheel, index) => (
                <React.Fragment key={index}>
                    {index > 0 && <View style={sharedStyles.separator} />}
                    <PickerWheel
                        data={wheel.data}
                        selectedValue={wheel.selectedValue}
                        onValueChange={wheel.onValueChange}
                        theme={theme}
                        width={wheel.width}
                        fixedWidth={wheel.fixedWidth}
                        textAlign={wheel.textAlign}
                        columnIndex={index}
                        totalColumns={wheels.length}
                    />
                </React.Fragment>
            ))}
            <View style={selectionIndicatorStyle} />
        </View>
    );
};
