import { router } from 'expo-router';
import { View } from 'react-native';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { TravelMedia, DestinationCard, SectionHeading } from '../components/ui/TravelMedia';
import { ActionButton } from '../components/ui/ActionButton';
import { TextAction } from '../components/ui/TextAction';
import { theme as t } from '../theme';
export default function Home() {
  return <PrototypeLayout title={'Lên đường theo\ncách của bạn.'} subtitle="Lịch trình theo thời gian, ngân sách và những điều bạn muốn trải nghiệm." actions={<ActionButton label="Bắt đầu lập lịch trình" onPress={() => router.replace('/trip-input')} />}>
    <TravelMedia />
    <SectionHeading title="Khám phá trước khi đi" subtitle="Từ biển xanh đến những con phố cổ." />
    <View style={{ flexDirection: 'row', gap: t.spacing.md }}>
      <DestinationCard destination="hoi-an" compact onPress={() => router.push('/destination?id=hoi-an')} />
      <DestinationCard destination="my-khe" compact onPress={() => router.push('/destination?id=my-khe')} />
    </View>
    <TextAction label="Xem các điểm đến" onPress={() => router.replace('/explore')} />
  </PrototypeLayout>;
}
