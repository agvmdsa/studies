// Renderiza cada pagina de um PDF em PNG. Uso: swift pdfrender.swift arquivo.pdf pasta_saida
import Foundation
import PDFKit
import AppKit
let a = CommandLine.arguments
guard a.count > 2, let doc = PDFDocument(url: URL(fileURLWithPath: a[1])) else { print("erro"); exit(1) }
print("paginas:", doc.pageCount)
for i in 0..<doc.pageCount {
  guard let page = doc.page(at: i) else { continue }
  let r = page.bounds(for: .mediaBox); let scale: CGFloat = 1.6
  let img = NSImage(size: NSSize(width: r.width*scale, height: r.height*scale))
  img.lockFocus(); NSColor.white.set(); NSRect(origin: .zero, size: img.size).fill()
  let ctx = NSGraphicsContext.current!.cgContext; ctx.scaleBy(x: scale, y: scale); page.draw(with: .mediaBox, to: ctx)
  img.unlockFocus()
  if let t = img.tiffRepresentation, let b = NSBitmapImageRep(data: t), let png = b.representation(using: .png, properties: [:]) {
    try? png.write(to: URL(fileURLWithPath: "\(a[2])/p\(i+1).png")) }
}
