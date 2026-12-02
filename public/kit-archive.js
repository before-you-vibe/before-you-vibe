import { invoiceCSV } from "./dashboard.js";
import { zip, zipBytes } from "./zip.js";

// The workbook and the CSV share the same fictional records, including the March/April boundary.
export function invoiceWorkbook() {
  const rows = invoiceCSV
    .trimEnd()
    .split("\n")
    .map((line, row) => {
      const cells = line.split(",").map((v, col) => {
        const ref = String.fromCharCode(65 + col) + (row + 1);
        return row && col === 3
          ? '<c r="' + ref + '"><v>' + Number(v) + "</v></c>"
          : '<c r="' + ref + '" t="inlineStr"><is><t>' + v + "</t></is></c>";
      });
      return '<row r="' + (row + 1) + '">' + cells.join("") + "</row>";
    });
  const spreadsheet =
    "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
  const office =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const rel = (type, target) =>
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' +
    office +
    "/" +
    type +
    '" Target="' +
    target +
    '"/></Relationships>';
  return zipBytes({
    "[Content_Types].xml":
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
    "_rels/.rels": rel("officeDocument", "xl/workbook.xml"),
    "xl/workbook.xml":
      '<workbook xmlns="' +
      spreadsheet +
      '" xmlns:r="' +
      office +
      '"><sheets><sheet name="Invoices" sheetId="1" r:id="rId1"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels": rel("worksheet", "worksheets/sheet1.xml"),
    "xl/worksheets/sheet1.xml":
      '<worksheet xmlns="' +
      spreadsheet +
      '"><sheetData>' +
      rows.join("") +
      "</sheetData></worksheet>",
  });
}
export function kitArchive(files) {
  if (!Object.hasOwn(files, "fixtures/invoices.csv")) return zip(files);
  return zip({ ...files, "fixtures/invoices.xlsx": invoiceWorkbook() });
}
