import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  BlobProvider,
  PDFViewer,
} from "@react-pdf/renderer";
import { styles } from "./PDFStyled";

let items = [
  {
    ref: "HD070-GP",
    code: "1054",
    description: "ALTA DENSIDAD HD070-GP",
    quantity: "74250.00 KG",
    perunitprice: "1.146395",
    descount: "0.00",
    amount: "85119.82",
  },
  {
    ref: "HD070-GP",
    code: "1054",
    description: "ALTA DENSIDAD HD070-GP",
    quantity: "74250.00 KG",
    perunitprice: "1.146395",
    descount: "0.00",
    amount: "85119.82",
  },
];

const currentDate = new Date();
const year = currentDate.getFullYear();
const month = ("0" + (currentDate.getMonth() + 1)).slice(-2);
const day = ("0" + currentDate.getDate()).slice(-2);
const hours = ("0" + currentDate.getHours()).slice(-2);
const minutes = ("0" + currentDate.getMinutes()).slice(-2);

const formattedDateTime = `${day}/${month}/${year} ${hours}:${minutes}`;
console.log(formattedDateTime);

const Pdf = () => (
  <>
    {/* <PDFViewer style={{ width: "100%", height: "100vh" }}> */}
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.topHeader}>
          <Text style={styles.companyName}>{"Mindiii Stystems Pvt. Ltd."}</Text>
          <Text>{"119, Brajeshwari Extension, Piplyahana, Indore"}</Text>
          <Text>{"Tel : 917-924-3305"}</Text>
          <Text>{"RNC : 1-30-58496-6"}</Text>
        </View>
        <View style={styles.supplierSection}>
          <Text>{"SUPPLIER INFO"}</Text>
          <div style={styles.supplierInfo}>
            <Text>{"[0007] LATIN AMERICAN POLYMERS LLC"}</Text>
            <Text>{"TEL : (203) 649 - 4136"}</Text>
            <Text>{"726 SOUTH MAIN STREET, CHESHIRE, CT, USA"}</Text>
          </div>
          <div style={styles.orderInfo}>
            <Text>{"Order Number : 002103"}</Text>
            <Text>{"Issue Date : 13/02/2024"}</Text>
            <Text>{"Order Id : 306322"}</Text>
          </div>
        </View>
        <View style={styles.thickDivider}></View>
        <View style={styles.tableHeader}>
          <Text>{"Ref."}</Text>
          <Text>{"Product Code"}</Text>
          <Text>{"Product Description"}</Text>
          <Text>{"Quantity"}</Text>
          <Text>{"Unit/Price"}</Text>
          <Text>{"Desc."}</Text>
          <Text>{"Amount"}</Text>
        </View>
        <View style={styles.thinDivider}></View>
        {items.map((val) => {
          return (
            <View style={styles.tableData}>
              <Text>{val.ref}</Text>
              <Text>{val.code}</Text>
              <Text>{val.description}</Text>
              <Text>{val.quantity}</Text>
              <Text>{val.perunitprice}</Text>
              <Text>{val.descount}</Text>
              <Text>{val.amount}</Text>
            </View>
          );
        })}

        <View style={styles.specialNotes}>
          <Text>{"SPECIAL NOTES"}</Text>
        </View>
        <View style={styles.footerSection}>
          <View style={styles.thinDivider}></View>
          <View style={styles.totalFooter}>
            <Text>{"Sub Total"}</Text>
            <Text>{"85119.82"}</Text>
            <Text>{"Desc."}</Text>
            <Text>{"0.00"}</Text>
            <Text>{"Amount"}</Text>
            <Text>{"0.00"}</Text>
            <Text>{"TOTAL US$"}</Text>
            <Text>{"85119.82"}</Text>
          </View>
          <View style={styles.thickDivider}></View>
          <View style={styles.printDate}>
            <Text>{`Printed on ${formattedDateTime} page. 001`}</Text>
          </View>
          <View style={styles.bottomDivider}>
            <Text style={styles.bottom}></Text>
            <Text style={styles.bottom}></Text>
          </View>
          <View style={styles.bottomText}>
            <Text>Made By</Text>
            <Text>Authorized By</Text>
          </View>
        </View>
      </Page>
    </Document>
    {/* </PDFViewer> */}
  </>
);

export const DownloadPDF = () => (
  <BlobProvider document={<Pdf />}>
    {({ blob, url, loading, error }) => (
      <a href={url} download="Citrans_invoice.pdf">
        Download Invoice
      </a>
    )}
  </BlobProvider>
);
