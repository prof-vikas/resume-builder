import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 11,
    fontFamily: 'Helvetica'
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold'
  }
})

export default function ProfessionalPdf({ resume }) {
  const { personal } = resume

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View>
          <Text style={styles.name}>{personal.fullName}</Text>
          <Text>{personal.email}</Text>
          <Text>{personal.phone}</Text>
        </View>

        <View style={{ marginTop: 10 }}>
          <Text>Professional Summary</Text>
          <Text>{personal.summary}</Text>
        </View>
      </Page>
    </Document>
  )
}
