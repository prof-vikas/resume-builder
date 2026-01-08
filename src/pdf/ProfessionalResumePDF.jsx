import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 11,
    fontFamily: 'Helvetica'
  },
  header: {
    marginBottom: 10
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  section: {
    marginTop: 10
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold'
  }
})

export default function ProfessionalResumePDF({ resume }) {
  const { personal } = resume

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{personal.fullName}</Text>
          <Text>{personal.email} | {personal.phone}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.title}>Professional Summary</Text>
          <Text>{personal.summary}</Text>
        </View>
      </Page>
    </Document>
  )
}
