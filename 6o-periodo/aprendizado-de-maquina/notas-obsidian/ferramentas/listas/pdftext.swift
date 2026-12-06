// Extrai o texto de um PDF (PDFKit do macOS). Uso: swift pdftext.swift arquivo.pdf > saida.txt
import Foundation
import PDFKit
let args = CommandLine.arguments
guard args.count > 1, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])) else { print("erro ao abrir"); exit(1) }
print("paginas:", doc.pageCount)
for i in 0..<doc.pageCount { print("=== pagina \(i+1) ==="); print(doc.page(at: i)?.string ?? "") }
