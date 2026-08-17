import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const formatCOP = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(valor);

export function generarPDF(cliente, productos) {
  const doc = new jsPDF();

  const fecha = new Date();

  const subtotal = productos.reduce(
    (acc, p) => acc + p.cantidad * p.precio,
    0
  );

  const iva = subtotal * 0.19;
  const total = subtotal + iva;

  doc.setFontSize(20);
  doc.text("FACTURAS COLOMBIA", 14, 20);

  doc.setFontSize(11);

  doc.text(
    `Factura No: FC-${fecha.getFullYear()}-${Date.now()
      .toString()
      .slice(-6)}`,
    14,
    30
  );

  doc.text(
    `Fecha: ${fecha.toLocaleDateString("es-CO")}`,
    14,
    37
  );

  doc.text(
    `Hora: ${fecha.toLocaleTimeString("es-CO")}`,
    14,
    44
  );

  doc.text("CLIENTE", 14, 58);

  doc.text(cliente.nombre, 14, 65);
  doc.text(`NIT: ${cliente.nit}`, 14, 72);
  doc.text(cliente.ciudad, 14, 79);

  autoTable(doc, {
    startY: 90,

    head: [["Producto", "Cant.", "Precio", "Subtotal"]],

    body: productos.map((p) => [
      p.nombre,
      p.cantidad,
      formatCOP(p.precio),
      formatCOP(p.cantidad * p.precio),
    ]),
  });

  let y = doc.lastAutoTable.finalY + 15;

  doc.text(`Subtotal: ${formatCOP(subtotal)}`, 140, y);

  y += 8;

  doc.text(`IVA (19%): ${formatCOP(iva)}`, 140, y);

  y += 8;

  doc.setFontSize(14);

  doc.text(`TOTAL: ${formatCOP(total)}`, 140, y);

  y += 20;

  doc.setFontSize(11);

  doc.text(
    "Gracias por utilizar Facturas Colombia.",
    14,
    y
  );

  doc.save(
    `Factura_FC-${fecha.getFullYear()}-${Date.now()
      .toString()
      .slice(-6)}.pdf`
  );
}