import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { Product } from "@/types/product";

export const generatePricePDF = async (
  products: Product[],
  type: "retail" | "wholesale"
): Promise<void> => {
  const title = type === "retail" ? "Retail Price List" : "Wholesale Price List";
  const priceKey = type === "retail" ? "retailPrice" : "wholesalePrice";
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>${title} - PGL PriceBook</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          padding: 40px;
          color: #1A1A1A;
          background: white;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 3px solid #DC143C;
        }
        .logo {
          font-size: 40px;
          font-weight: 700;
          color: #DC143C;
          margin-bottom: 8px;
          letter-spacing: 2px;
        }
        .subtitle {
          font-size: 18px;
          color: #666666;
          margin-bottom: 5px;
        }
        .date {
          font-size: 14px;
          color: #999999;
        }
        .contact-info {
          background: #F5F5F5;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 30px;
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
        }
        .contact-item {
          font-size: 13px;
          color: #666666;
          margin: 5px 15px;
        }
        .contact-item strong {
          color: #DC143C;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 30px;
        }
        thead {
          background: linear-gradient(135deg, #DC143C 0%, #FF1744 100%);
        }
        th {
          color: white;
          padding: 14px 12px;
          text-align: left;
          font-weight: 600;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        td {
          padding: 12px;
          border-bottom: 1px solid #E5E5E5;
          font-size: 15px;
        }
        tbody tr:last-child td {
          border-bottom: none;
        }
        tbody tr:hover {
          background-color: #FAFAFA;
        }
        .product-name {
          font-weight: 500;
        }
        .category {
          font-size: 12px;
          color: #999999;
          font-style: italic;
        }
        .price {
          font-weight: 700;
          color: #DC143C;
          text-align: right;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 2px solid #E5E5E5;
          text-align: center;
        }
        .footer-content {
          color: #666666;
          font-size: 13px;
          line-height: 1.6;
        }
        .footer-brand {
          font-weight: 700;
          color: #DC143C;
          margin-top: 10px;
          font-size: 16px;
        }
        .summary {
          background: #F9F9F9;
          padding: 15px;
          border-radius: 8px;
          margin-top: 20px;
          text-align: right;
        }
        .summary-text {
          font-size: 14px;
          color: #666666;
        }
        .summary-count {
          font-size: 18px;
          font-weight: 700;
          color: #DC143C;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">PGL</div>
        <div class="subtitle">${title}</div>
        <div class="date">${currentDate}</div>
      </div>

      <div class="contact-info">
        <div class="contact-item"><strong>Phone:</strong> +63 XXX XXX XXXX</div>
        <div class="contact-item"><strong>Email:</strong> sales@pgl.com</div>
        <div class="contact-item"><strong>Website:</strong> www.pgl.com</div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width: 55%">Product Name</th>
            <th style="width: 25%">Category</th>
            <th style="width: 20%">Price</th>
          </tr>
        </thead>
        <tbody>
          ${products
            .map(
              (product) => `
            <tr>
              <td class="product-name">${product.name}</td>
              <td class="category">${product.category || "-"}</td>
              <td class="price">₱${product[priceKey].toFixed(2)}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>

      <div class="summary">
        <div class="summary-text">Total Products</div>
        <div class="summary-count">${products.length}</div>
      </div>

      <div class="footer">
        <div class="footer-content">
          All prices are subject to change without notice.<br>
          For inquiries and orders, please contact us using the information above.
        </div>
        <div class="footer-brand">PGL PriceBook</div>
      </div>
    </body>
    </html>
  `;

  const { uri } = await Print.printToFileAsync({ html: htmlContent });
  const isAvailable = await Sharing.isAvailableAsync();

  if (!isAvailable) {
    throw new Error("Sharing is not available on this device");
  }

  await Sharing.shareAsync(uri, {
    mimeType: "application/pdf",
    dialogTitle: `Share ${title}`,
    UTI: "com.adobe.pdf",
  });
};
