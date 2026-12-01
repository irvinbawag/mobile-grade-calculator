import React, { useState } from "react";
import {
  Alert,
  Keyboard,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type GradeResult = {
  finalGrade: number;
  equivalent: string;
  remarks: string;
};

export default function App() {
  // All input values are stored as text while the student is typing.
  const [studentNumber, setStudentNumber] = useState("");
  const [studentName, setStudentName] = useState("");
  const [courseSection, setCourseSection] = useState("");
  const [subject, setSubject] = useState("");
  const [quizScore, setQuizScore] = useState("");
  const [activityScore, setActivityScore] = useState("");
  const [examScore, setExamScore] = useState("");
  const [result, setResult] = useState<GradeResult | null>(null);

  function getEquivalent(grade: number): string {
    if (grade >= 90) return "A - Outstanding";
    if (grade >= 85) return "B - Very Satisfactory";
    if (grade >= 80) return "C - Satisfactory";
    if (grade >= 75) return "D - Fairly Satisfactory";
    return "F - Did Not Meet Expectations";
  }

  function calculateGrade() {
    Keyboard.dismiss();

    // Check the student information first.
    if (
      !studentNumber.trim() ||
      !studentName.trim() ||
      !courseSection.trim() ||
      !subject.trim()
    ) {
      Alert.alert(
        "Missing Information",
        "Complete all student information fields.",
      );
      setResult(null);
      return;
    }

    // Check for empty score fields before converting text to numbers.
    if (!quizScore.trim() || !activityScore.trim() || !examScore.trim()) {
      Alert.alert(
        "Missing Scores",
        "Enter the quiz, activity, and examination scores.",
      );
      setResult(null);
      return;
    }

    const quiz = Number(quizScore);
    const activity = Number(activityScore);
    const exam = Number(examScore);
    const scores = [quiz, activity, exam];

    // Accepted scores are numbers from 0 to 100 only.
    if (
      scores.some(
        (score) => !Number.isFinite(score) || score < 0 || score > 100,
      )
    ) {
      Alert.alert(
        "Invalid Score",
        "Each score must be a number from 0 to 100.",
      );
      setResult(null);
      return;
    }

    const finalGrade = quiz * 0.3 + activity * 0.3 + exam * 0.4;
    const equivalent = getEquivalent(finalGrade);
    const remarks = finalGrade >= 75 ? "PASSED" : "FAILED";

    setResult({ finalGrade, equivalent, remarks });
  }

  function clearForm() {
    setStudentNumber("");
    setStudentName("");
    setCourseSection("");
    setSubject('');
    setQuizScore("");
    setActivityScore("");
    setExamScore("");
    setResult(null);
    Keyboard.dismiss();
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Mobile Grade Calculator</Text>
        <Text style={styles.subtitle}>Laboratory Activity 2</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Student Information</Text>

          <Text style={styles.label}>Student Number</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 2026-00123"
            value={studentNumber}
            onChangeText={(text) => {
              setStudentNumber(text);
              setResult(null);
            }}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Complete Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Ana Dela Cruz"
            value={studentName}
            onChangeText={(text) => {
              setStudentName(text);
              setResult(null);
            }}
          />

          <Text style={styles.label}>Course / Section</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., BSIT 3A"
            value={courseSection}
            onChangeText={(text) => {
              setCourseSection(text);
              setResult(null);
            }}
          />

          <Text style={styles.label}>Subject</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter Subject"
            value={subject}
            onChangeText={(text) => {
              setSubject(text);
              setResult(null);
            }}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Assessment Scores</Text>
          <Text style={styles.hint}>
            Enter a score from 0 to 100 in each field.
          </Text>

          <Text style={styles.label}>Quiz Score (30%)</Text>
          <TextInput
            style={styles.input}
            placeholder="0 - 100"
            value={quizScore}
            onChangeText={(text) => {
              setQuizScore(text);
              setResult(null);
            }}
            keyboardType="decimal-pad"
          />

          <Text style={styles.label}>Activity Score (30%)</Text>
          <TextInput
            style={styles.input}
            placeholder="0 - 100"
            value={activityScore}
            onChangeText={(text) => {
              setActivityScore(text);
              setResult(null);
            }}
            keyboardType="decimal-pad"
          />

          <Text style={styles.label}>Examination Score (40%)</Text>
          <TextInput
            style={styles.input}
            placeholder="0 - 100"
            value={examScore}
            onChangeText={(text) => {
              setExamScore(text);
              setResult(null);
            }}
            keyboardType="decimal-pad"
          />
        </View>

        <Pressable style={styles.calculateButton} onPress={calculateGrade}>
          <Text style={styles.buttonText}>CALCULATE GRADE</Text>
        </Pressable>

        <Pressable style={styles.clearButton} onPress={clearForm}>
          <Text style={styles.clearButtonText}>CLEAR FORM</Text>
        </Pressable>

        {result !== null && (
          <View style={styles.resultCard}>
            <Text style={styles.sectionTitle}>Grade Result</Text>
            <Text style={styles.resultLine}>Student: {studentName}</Text>
            <Text style={styles.resultLine}>Student No.: {studentNumber}</Text>
            <Text style={styles.resultLine}>
              Course / Section: {courseSection}
            </Text>
            <Text style={styles.resultLine}>Subject: {subject}</Text>
            <Text style={styles.finalGrade}>
              Final Grade: {result.finalGrade.toFixed(2)}
            </Text>
            <Text style={styles.resultLine}>
              Equivalent: {result.equivalent}
            </Text>
            <Text
              style={
                result.remarks === "PASSED" ? styles.passed : styles.failed
              }
            >
              {result.remarks}
            </Text>
            <Text style={styles.resultLine}>
  {result.remarks === 'PASSED'
    ? 'Keep up the good work!'
    : 'Review your lessons and try again.'}
</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f2f5fa" },
  content: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FF0000",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#5c6b80",
    textAlign: "center",
    marginTop: 4,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginTop: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#173b70",
    marginBottom: 10,
  },
  hint: { color: "#555e70", fontSize: 13, marginBottom: 8 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 5,
    color: "#26334a",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cad3e0",
    borderRadius: 8,
    padding: 11,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },
  calculateButton: {
    backgroundColor: "#1d5eae",
    padding: 15,
    borderRadius: 9,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "bold" },
  clearButton: {
    borderWidth: 1,
    borderColor: "#1d5eae",
    padding: 13,
    borderRadius: 9,
    alignItems: "center",
    marginTop: 10,
  },
  clearButtonText: { color: "#1d5eae", fontSize: 15, fontWeight: "bold" },
  resultCard: {
    backgroundColor: "#e9f1ff",
    borderLeftWidth: 4,
    borderLeftColor: "#1d5eae",
    borderRadius: 9,
    padding: 16,
    marginTop: 18,
  },
  resultLine: { fontSize: 15, marginTop: 5, color: "#24364e" },
  finalGrade: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#173b70",
    marginTop: 14,
  },
  passed: { fontSize: 18, fontWeight: "bold", color: "#146b3a", marginTop: 12 },
  failed: { fontSize: 18, fontWeight: "bold", color: "#b52828", marginTop: 12 },
});
