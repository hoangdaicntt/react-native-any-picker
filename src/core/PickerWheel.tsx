import React, { useState, useRef, useEffect } from 'react';
import { View, Text } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { PickerWheelProps } from './types';
import { sharedStyles } from '../utils/styles';
import {
    ITEM_HEIGHT,
    FONT_SIZE_XL,
    FONT_SIZE_SM,
    DEFAULT_COLORS,
} from '../utils/constants';

/**
 * PickerWheel - A single scrollable wheel component with smooth animations
 * Extracted from the original DateTimePicker implementation
 */
export const PickerWheel: React.FC<PickerWheelProps> = ({
    data,
    selectedValue,
    onValueChange,
    theme,
    width,
    fixedWidth = false,
    textAlign = 'center',
    columnIndex,
    totalColumns,
}) => {
    // Add padding items before and after for proper scrolling
    const paddingData = [null, null, ...data, null, null];

    const scrollRef = useRef<any>(null);
    const [scrollOffset, setScrollOffset] = useState(() => {
        const index = data.indexOf(selectedValue);
        return index >= 0 ? index : 0;
    });

    // Scroll to initial position when selected value changes
    useEffect(() => {
        const index = data.indexOf(selectedValue);
        if (index >= 0) {
            // Use setTimeout to ensure FlashList is fully mounted
            const timer = setTimeout(() => {
                scrollRef.current?.scrollToOffset({
                    offset: index * ITEM_HEIGHT,
                    animated: false
                });
                setScrollOffset(index);
            }, 100);

            return () => clearTimeout(timer);
        }
        return undefined;
    }, [selectedValue, data]);

    // Calculate container style
    const containerStyle = fixedWidth
        ? sharedStyles.wheelContainerFixed
        : width
            ? [sharedStyles.wheelContainer, { width }]
            : sharedStyles.wheelContainer;

    // Generate snap offsets for FlashList
    const snapOffsets = paddingData.map((_, index) => index * ITEM_HEIGHT);

    // Get theme colors with defaults
    const textColor = theme?.colors?.text || DEFAULT_COLORS.text;
    const fontFamily = theme?.fonts?.family;
    const fontSizeXL = theme?.fonts?.size?.xl || FONT_SIZE_XL;
    const fontSizeSM = theme?.fonts?.size?.sm || FONT_SIZE_SM;

    return (
        <View style={containerStyle}>
            <FlashList<string | number | null>
                ref={scrollRef}
                data={paddingData}
                renderItem={({ item, index }) => {
                    // Render padding items as empty space
                    if (item === null) {
                        return <View key={`padding-${index}`} style={sharedStyles.wheelItem} />;
                    }

                    const dataIndex = index - 2;
                    const isSelected = Math.round(scrollOffset) === dataIndex;

                    // Calculate distance-based opacity and size for iOS-style gradient
                    const distance = Math.abs(dataIndex - scrollOffset);

                    // Smooth interpolation for font size (18 -> 11)
                    let fontSize = fontSizeXL;
                    if (distance <= 2) {
                        fontSize = fontSizeXL - (distance * 3.5);
                    } else {
                        fontSize = fontSizeSM;
                    }

                    // Smooth interpolation for opacity (1.0 -> 0.15)
                    let opacity = 1;
                    if (distance === 0) {
                        opacity = 1;
                    } else if (distance <= 2) {
                        opacity = Math.max(0.15, 1 - (distance * 0.35));
                    } else {
                        opacity = 0.15;
                    }

                    // Determine text alignment based on column index for multi-column layout
                    let itemTextAlign: 'left' | 'center' | 'right' = textAlign;
                    if (totalColumns === 3 && columnIndex !== undefined) {
                        itemTextAlign = 'center'; // All columns centered for now
                    }

                    return (
                        <View key={index} style={[sharedStyles.wheelItem, { opacity }]}>
                            <Text
                                allowFontScaling={false}
                                style={{
                                    fontSize,
                                    color: textColor,
                                    fontWeight: isSelected ? '700' : '400',
                                    textAlign: itemTextAlign,
                                    fontFamily,
                                }}
                            >
                                {typeof item === 'number' && index >= 2 && index < paddingData.length - 2
                                    ? String(item).padStart(2, '0')
                                    : item}
                            </Text>
                        </View>
                    );
                }}
                keyExtractor={(item: any, index: number) => `${index}-${item}`}
                showsVerticalScrollIndicator={false}
                snapToOffsets={snapOffsets}
                decelerationRate="fast"
                onScroll={(event: any) => {
                    // Use exact scroll position for smooth interpolation
                    const offset = event.nativeEvent.contentOffset.y / ITEM_HEIGHT;
                    setScrollOffset(offset);
                }}
                onMomentumScrollEnd={(event: any) => {
                    const index = Math.round(event.nativeEvent.contentOffset.y / ITEM_HEIGHT);
                    if (data[index] !== undefined) {
                        onValueChange(data[index], index);
                    }
                }}
            />
        </View>
    );
};
