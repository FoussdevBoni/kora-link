import * as React from 'react';
import { Appbar } from 'react-native-paper';
import { colors } from '../../utils/colors';

interface Props {
 title: string,
 goBack: ()=>void
}
const StackAppbar: React.FC<Props> = ({title , goBack}) => (
  <Appbar.Header style={{ backgroundColor: colors.primary}}>
    <Appbar.BackAction onPress={goBack}  color="white" />
    <Appbar.Content title={title} titleStyle={{ color: 'white' }}/>
   
  </Appbar.Header>
);

export default StackAppbar