import { StyleSheet } from 'react-native';

export const headerStyles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  headerWrapper: {
    flexDirection: 'row',
    paddingLeft: 20,
    gap: 80,
    flex: 1,
    alignItems: 'center',
  },
  iconWrapper: {
    width: 27,
    height: 27,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    fontSize: 20,
    fontFamily: 'Chillax-Variable',
  },
  imageWrapper: {
    flex: 1,
    alignItems: 'flex-end',
  },
});
