import { Text, View } from 'react-native';
import type { DestinationStory } from './destinationStories';
import { introductionParagraphs } from './destinationStories';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t } from '../../theme';
export function DestinationArticle({story}:{story?:DestinationStory}){
 const type=useComponentTypography();
 if(!story)return <FeedbackBanner severity="info" message="Chưa có câu chuyện điểm đến" detail="Thông tin tham quan hiện có vẫn hiển thị ở phía trên."/>;
 const sections=[...story.destinationStory].sort((a,b)=>a.order-b.order);
 return <View style={{gap:t.spacing.xl}}>
  <Text accessibilityRole="header" style={{...type.section,color:t.color.text.primary}}>Giới thiệu</Text>
  <Text style={{...type.bodyStrong,color:t.color.text.primary}}>{story.summary}</Text>
  {introductionParagraphs(story.introduction,story.summary).map((paragraph,index)=><Text key={index} style={{...type.body,color:t.color.text.primary}}>{paragraph}</Text>)}
  <Text accessibilityRole="header" style={{...type.section,color:t.color.text.primary}}>Câu chuyện điểm đến</Text>
  {sections.length===0&&<Text style={{...type.body,color:t.color.text.secondary}}>Chưa có đề mục cho bài viết này.</Text>}
  {sections.map(section=><View key={section.order} style={{gap:t.spacing.lg,paddingTop:t.spacing.lg,borderTopWidth:1,borderColor:t.color.border.subtle}}>
   <Text accessibilityRole="header" style={{...type.section,color:t.color.text.primary}}>{String(section.order).padStart(2,'0')} | {section.title}</Text>
   {section.type==='paragraph'?section.paragraphs.map((paragraph,index)=><Text key={index} style={{...type.body,color:t.color.text.primary}}>{paragraph}</Text>):section.items.map((item,index)=><View key={index} style={{flexDirection:'row',gap:t.spacing.sm}}><Text accessible={false} style={{...type.body,color:t.color.text.primary}}>•</Text><Text style={{...type.body,color:t.color.text.primary,flex:1}}>{item}</Text></View>)}
  </View>)}
 </View>;
}
