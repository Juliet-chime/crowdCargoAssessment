import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

const PRIMARY = '#0E0A2D';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },

  stepWrapper: {
    flex: 1,
  },

  label: {
    fontSize: 8,
    fontWeight: '500',
    color: colors.primaryBlue,
    marginBottom: 8,
    fontFamily: 'Chillax',
  },

  alignLeft: {
    textAlign: 'right',
  },

  row: {
    flexDirection: 'row',
  },

  circle: {
    width: 18,
    height: 18,
    borderRadius: 18,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },

  circleCompleted: {
    backgroundColor: PRIMARY,
  },

  check: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },

  line: {
    height: 1,
    flex: 1,
  },

  lineCompleted: {
    backgroundColor: PRIMARY,
  },

  linePending: {
    backgroundColor: colors.challengeText,
  },
});
