import React, { useState } from 'react';
import {
  PixelRatio,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { EnrichedMarkdownText } from 'react-native-enriched-markdown';

const message =
  'Take a look at https://example.com/docs/overview and tell me what you think.';
const markdownStyle = {
  paragraph: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 0,
    color: '#172133',
  },
};
const px = (value) => PixelRatio.getPixelSizeForLayoutSize(value);

function Sample({ strategy, width, onMeasure }) {
  const [size, setSize] = useState('');
  return (
    <View style={{ alignItems: 'flex-start', marginTop: 32 }}>
      <Text style={{ color: '#354969', fontWeight: '600', marginBottom: 12 }}>
        {width ? 'Fixed to the reported width' : 'Content-sized bubble'}
      </Text>
      <View
        style={{
          maxWidth: '100%',
          paddingHorizontal: 12,
          paddingVertical: 5,
          borderRadius: 14,
          backgroundColor: '#e1edff',
        }}
      >
        <EnrichedMarkdownText
          markdown={message}
          flavor="github"
          textBreakStrategy={strategy}
          markdownStyle={markdownStyle}
          containerStyle={width ? { width } : undefined}
          onLayout={({ nativeEvent: { layout } }) => {
            setSize(`${px(layout.width)} × ${px(layout.height)} px`);
            onMeasure?.(layout.width);
          }}
        />
      </View>
      <Text style={{ marginTop: 32, color: '#53647d' }}>
        Markdown frame: {size}
      </Text>
    </View>
  );
}

function Samples({ strategy }) {
  const [width, setWidth] = useState(0);
  return (
    <>
      <Sample strategy={strategy} onMeasure={setWidth} />
      {width > 0 && <Sample strategy={strategy} width={width} />}
    </>
  );
}

export default function App() {
  const [strategy, setStrategy] = useState('highQuality');
  return (
    <ScrollView
      style={{ backgroundColor: 'white' }}
      contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 54 }}
    >
      <StatusBar hidden />
      <Text style={{ color: '#172133', fontWeight: '700', fontSize: 24 }}>
        Wrapped link
      </Text>
      <Text style={{ color: '#53647d', marginVertical: 12 }}>
        GitHub Markdown · Android · {PixelRatio.get()}×
      </Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {['highQuality', 'balanced'].map((value) => (
          <Pressable
            key={value}
            onPress={() => setStrategy(value)}
            accessibilityRole="button"
            style={{
              backgroundColor: strategy === value ? '#223e68' : '#edf1f7',
              padding: 12,
              borderRadius: 8,
            }}
          >
            <Text
              style={{
                fontWeight: '600',
                color: strategy === value ? 'white' : '#223e68',
              }}
            >
              {value}
            </Text>
          </Pressable>
        ))}
      </View>
      <Samples key={strategy} strategy={strategy} />
    </ScrollView>
  );
}
