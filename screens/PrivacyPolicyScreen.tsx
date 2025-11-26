import React from "react";
import { StyleSheet, ScrollView, View, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, Typography } from "@/constants/theme";

export default function PrivacyPolicyScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const handleEmailPress = () => {
    Linking.openURL("mailto:pglenterprisessolutions2028@gmail.com");
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{
        paddingTop: Spacing.lg,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
    >
      <ThemedText style={[styles.heading1, { fontSize: Typography.headingLarge.fontSize, fontWeight: Typography.headingLarge.fontWeight }]}>
        Privacy Policy
      </ThemedText>
      <ThemedText style={[styles.paragraph, { color: theme.textSecondary, fontSize: Typography.caption.fontSize }]}>
        Last updated: November 26, 2025
      </ThemedText>
      
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.
      </ThemedText>

      <ThemedText style={[styles.heading2, { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight }]}>
        Interpretation and Definitions
      </ThemedText>
      
      <ThemedText style={[styles.heading3, { fontSize: Typography.bodyLarge.fontSize, fontWeight: "600" }]}>
        Interpretation
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
      </ThemedText>

      <ThemedText style={[styles.heading3, { fontSize: Typography.bodyLarge.fontSize, fontWeight: "600" }]}>
        Definitions
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        For the purposes of this Privacy Policy:
      </ThemedText>
      
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Account</ThemedText> means a unique account created for You to access our Service or parts of our Service.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Application</ThemedText> refers to PGL Price Book, the software program provided by the Company.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Company</ThemedText> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to PGL ENTERPRISES, Chengalpattu, Tamil Nadu.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Country</ThemedText> refers to: Karnataka, India
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Device</ThemedText> means any device that can access the Service such as a computer, a cell phone or a digital tablet.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Personal Data</ThemedText> is any information that relates to an identified or identifiable individual.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Service</ThemedText> refers to the Application.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Service Provider</ThemedText> means any natural or legal person who processes the data on behalf of the Company.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>Usage Data</ThemedText> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>You</ThemedText> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service.
        </ThemedText>
      </View>

      <ThemedText style={[styles.heading2, { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight }]}>
        Collecting and Using Your Personal Data
      </ThemedText>

      <ThemedText style={[styles.heading3, { fontSize: Typography.bodyLarge.fontSize, fontWeight: "600" }]}>
        Types of Data Collected
      </ThemedText>
      
      <ThemedText style={[styles.heading4, { fontWeight: "600", fontSize: Typography.bodyRegular.fontSize }]}>
        Personal Data
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to Usage Data.
      </ThemedText>

      <ThemedText style={[styles.heading4, { fontWeight: "600", fontSize: Typography.bodyRegular.fontSize }]}>
        Usage Data
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        Usage Data is collected automatically when using the Service. Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device's unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.
      </ThemedText>

      <ThemedText style={[styles.heading3, { fontSize: Typography.bodyLarge.fontSize, fontWeight: "600" }]}>
        Use of Your Personal Data
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        The Company may use Personal Data for the following purposes:
      </ThemedText>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>To provide and maintain our Service</ThemedText>, including to monitor the usage of our Service.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>To manage Your Account:</ThemedText> to manage Your registration as a user of the Service.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>To contact You:</ThemedText> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication.
        </ThemedText>
      </View>
      <View style={styles.listItem}>
        <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
          <ThemedText style={{ fontWeight: "600" }}>To manage Your requests:</ThemedText> To attend and manage Your requests to Us.
        </ThemedText>
      </View>

      <ThemedText style={[styles.heading3, { fontSize: Typography.bodyLarge.fontSize, fontWeight: "600" }]}>
        Retention of Your Personal Data
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.
      </ThemedText>

      <ThemedText style={[styles.heading3, { fontSize: Typography.bodyLarge.fontSize, fontWeight: "600" }]}>
        Transfer of Your Personal Data
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.
      </ThemedText>

      <ThemedText style={[styles.heading3, { fontSize: Typography.bodyLarge.fontSize, fontWeight: "600" }]}>
        Delete Your Personal Data
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You. Our Service may give You the ability to delete certain information about You from within the Service. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.
      </ThemedText>

      <ThemedText style={[styles.heading3, { fontSize: Typography.bodyLarge.fontSize, fontWeight: "600" }]}>
        Security of Your Personal Data
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially reasonable means to protect Your Personal Data, We cannot guarantee its absolute security.
      </ThemedText>

      <ThemedText style={[styles.heading2, { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight }]}>
        Children's Privacy
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers.
      </ThemedText>

      <ThemedText style={[styles.heading2, { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight }]}>
        Links to Other Websites
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit. We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.
      </ThemedText>

      <ThemedText style={[styles.heading2, { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight }]}>
        Changes to this Privacy Policy
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page. We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the "Last updated" date at the top of this Privacy Policy. You are advised to review this Privacy Policy periodically for any changes.
      </ThemedText>

      <ThemedText style={[styles.heading2, { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight }]}>
        Contact Us
      </ThemedText>
      <ThemedText style={[styles.paragraph, { fontSize: Typography.bodyRegular.fontSize }]}>
        If you have any questions about this Privacy Policy, You can contact us:
      </ThemedText>
      <ThemedText 
        style={[styles.email, { color: theme.primary, fontSize: Typography.bodyRegular.fontSize }]}
        onPress={handleEmailPress}
      >
        pglenterprisessolutions2028@gmail.com
      </ThemedText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heading1: {
    marginBottom: Spacing.sm,
  },
  heading2: {
    marginTop: Spacing["2xl"],
    marginBottom: Spacing.md,
  },
  heading3: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.sm,
  },
  heading4: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xs,
  },
  paragraph: {
    marginBottom: Spacing.md,
    lineHeight: 22,
  },
  listItem: {
    marginLeft: Spacing.md,
    marginBottom: Spacing.sm,
  },
  email: {
    textDecorationLine: "underline",
    marginBottom: Spacing["2xl"],
  },
});
