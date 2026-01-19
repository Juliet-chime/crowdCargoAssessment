import { Pressable, View } from 'react-native';
import { styles } from './style';

function CustomCheckbox({
  value,
  onChange = () => {},
}: {
  value?: any;
  onChange?: (e: any) => void;
}) {
  return (
    <Pressable onPress={() => onChange(!value)}>
      <View style={styles.checkBoxContainer}>
        {value && <View style={styles.checkBoxInner} />}
      </View>
    </Pressable>
  );
}

export default CustomCheckbox;
