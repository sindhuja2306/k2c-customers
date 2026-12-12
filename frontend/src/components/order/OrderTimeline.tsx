import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OrderTimelineStep } from '../../types/order';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

interface OrderTimelineProps {
  timeline: OrderTimelineStep[];
}

export const OrderTimeline: React.FC<OrderTimelineProps> = ({ timeline }) => {
  return (
    <View style={styles.container}>
      {timeline.map((step, index) => {
        const isLast = index === timeline.length - 1;

        return (
          <View key={`${step.status}_${index}`} style={styles.stepRow}>
            {/* Left Indicator & Connecting Line */}
            <View style={styles.indicatorCol}>
              <View
                style={[
                  styles.circle,
                  step.completed && styles.circleCompleted,
                  step.current && styles.circleCurrent,
                ]}
              >
                {step.completed ? (
                  <Ionicons name="checkmark" size={14} color={colors.surface} />
                ) : (
                  <View style={styles.innerDot} />
                )}
              </View>

              {!isLast && (
                <View
                  style={[
                    styles.line,
                    step.completed && styles.lineCompleted,
                  ]}
                />
              )}
            </View>

            {/* Right Step Content */}
            <View style={[styles.contentCol, isLast && styles.contentColLast]}>
              <View style={styles.titleRow}>
                <Text
                  style={[
                    styles.stepLabel,
                    step.completed && styles.stepLabelActive,
                    step.current && styles.stepLabelCurrent,
                  ]}
                >
                  {step.label}
                </Text>
                {step.timestamp ? (
                  <Text style={styles.timestamp}>{step.timestamp}</Text>
                ) : null}
              </View>

              <Text style={styles.stepDesc}>{step.description}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
  },
  indicatorCol: {
    alignItems: 'center',
    width: 28,
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  circleCompleted: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  circleCurrent: {
    borderColor: colors.mangoGolden,
    backgroundColor: colors.mangoGolden,
  },
  innerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.textMuted,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border,
    marginVertical: 2,
  },
  lineCompleted: {
    backgroundColor: colors.primary,
  },
  contentCol: {
    flex: 1,
    paddingLeft: spacing.md,
    paddingBottom: spacing.lg,
  },
  contentColLast: {
    paddingBottom: 0,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepLabel: {
    ...typography.bodyMedium,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  stepLabelActive: {
    color: colors.textPrimary,
  },
  stepLabelCurrent: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  timestamp: {
    ...typography.caption,
    color: colors.textMuted,
  },
  stepDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
});
