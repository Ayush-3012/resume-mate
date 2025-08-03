"use client";
import { useFormContext } from "@/context/FormContext";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function PDFPage() {
  const { data } = useFormContext();
  const router = useRouter();
  const pdfRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    const input = pdfRef.current;
    if (!input) return;

    try {
      const canvas = await html2canvas(input);
      console.log(canvas);
      // const canvas = await html2canvas(input);
      // const imgData = canvas.toDataURL("image/png");

      // const pdf = new jsPDF({
      //   orientation: "portrait",
      //   unit: "mm",
      //   format: "a4",
      // });

      // const pageWidth = pdf.internal.pageSize.getWidth();
      // const imgProps = pdf.getImageProperties(imgData);
      // const imgHeight = (imgProps.height * pageWidth) / imgProps.width;

      // pdf.addImage(imgData, "PNG", 0, 0, pageWidth, imgHeight);
      // pdf.save("user-details.pdf");
    } catch (err) {
      console.log(err);
    }

    // const pageWidth = pdf.internal.pageSize.getWidth();
    // const imgProps = pdf.getImageProperties(imgData);
    // const pageHeight = pdf.internal.pageSize.getHeight();

    // const imgWidth = pageWidth;
    // const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

    // pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    // pdf.save("user-details.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div
          ref={pdfRef}
          className="bg-white shadow-xl rounded-xl p-8 space-y-4 text-gray-700"
          // style={{
          //   backgroundColor: "#ffffff",
          //   color: "#111827",
          //   borderRadius: "12px",
          // }}
        >
          <h2 className="text-2xl font-bold text-center text-gray-800">
            PDF Preview
          </h2>

          <p>
            <span className="font-semibold">Name:</span> {data.name}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {data.email}
          </p>
          <p>
            <span className="font-semibold">Phone:</span> {data.phonenumber}
          </p>
          <p>
            <span className="font-semibold">Position:</span> {data.position}
          </p>
          <p>
            <span className="font-semibold">Description:</span>{" "}
            {data.description}
          </p>
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={() => router.back()}
            className="bg-gray-600 text-white cursor-pointer px-4 py-2 rounded hover:bg-gray-700 transition-all"
          >
            Back
          </button>
          <button
            onClick={handleDownload}
            className="bg-green-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-green-700 transition-all"
          >
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
