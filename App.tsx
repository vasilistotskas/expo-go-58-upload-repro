import { getDocumentAsync } from 'expo-document-picker';
import { File, UploadTask, UploadType } from 'expo-file-system';
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text } from 'react-native';

// Never contacted when the bug reproduces: the refusal happens before any request is made.
const UPLOAD_URL = 'https://example.com/upload';

export default function App() {
  const [log, setLog] = useState<string[]>([]);
  const say = (line: string) => {
    setLog((lines) => [...lines, line]);
  };

  const pickAndUpload = async () => {
    setLog([]);
    const result = await getDocumentAsync({ copyToCacheDirectory: true });
    if (result.canceled) {
      say('canceled');
      return;
    }
    const uri = result.assets[0].uri;
    say(`picked: ${uri}`);

    const file = new File(uri);
    say(`exists: ${String(file.exists)}, size: ${String(file.size)}`);

    try {
      const task = new UploadTask(file, UPLOAD_URL, {
        httpMethod: 'POST',
        uploadType: UploadType.BINARY_CONTENT,
        mimeType: result.assets[0].mimeType ?? 'application/octet-stream',
      });
      const response = await task.uploadAsync();
      say(`upload status: ${String(response.status)}`);
    } catch (error) {
      say(`upload threw: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Button title="Pick a file and upload it" onPress={() => void pickAndUpload()} />
      {log.map((line, index) => (
        <Text key={index} style={styles.line} testID={`log-${index}`}>
          {line}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 64, gap: 12 },
  line: { fontFamily: 'monospace', fontSize: 13 },
});
