import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 11
  },
  name: {
    fontSize: 18,
    color: '#2563eb',
    fontWeight: 'bold'
  }
})

export default function ModernPdf({ resume }) {
  const { personal } = resume

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{personal.fullName}</Text>
        <Text>{personal.email}</Text>
        <Text>{personal.phone}</Text>

        <Text style={{ marginTop: 10 }}>Profile</Text>
        <Text>{personal.summary}</Text>
      </Page>
    </Document>
  )
}
