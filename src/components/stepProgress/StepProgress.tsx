import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './style';

type Step = {
  label: string;
  completed: boolean;
};

const steps: Step[] = [
  { label: 'Accepted', completed: true },
  { label: 'Picked Up', completed: true },
  { label: 'Completed', completed: false },
];

export default function ProgressSteps() {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;

        return (
          <View key={index} style={[index === 2 ? {} : styles.stepWrapper]}>
            {/* Label */}
            <Text style={[styles.label]}>{step.label}</Text>

            {/* Row for circle + line */}
            <View
              style={[
                styles.row,
                index === 2
                  ? { alignItems: 'flex-end' }
                  : { alignItems: 'center' },
              ]}
            >
              {/* Circle */}
              <View
                style={[
                  styles.circle,
                  step.completed && styles.circleCompleted,
                ]}
              >
                <Text style={styles.check}>✓</Text>
              </View>

              {/* Line */}
              {!isLast && (
                <View
                  style={[
                    styles.line,
                    steps[index + 1].completed
                      ? styles.lineCompleted
                      : styles.linePending,
                  ]}
                />
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}
