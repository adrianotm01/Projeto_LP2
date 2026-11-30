package io.github.adriano.agrosoilapi.services;

import com.lowagie.text.*;
import com.lowagie.text.pdf.*;
import com.lowagie.text.pdf.draw.LineSeparator;
import io.github.adriano.agrosoilapi.models.Amostra;
import io.github.adriano.agrosoilapi.models.Coleta;
import org.springframework.stereotype.Service;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class PdfAmostraService {

    public ByteArrayInputStream gerarPdfComColetas(List<Coleta> coletas) {

        Document document = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            Font titulo = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
            Font subtitulo = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14);

            Paragraph tituloRelatorio = new Paragraph("Relatório de Amostras", titulo);
            tituloRelatorio.setAlignment(Element.ALIGN_CENTER);

            document.add(tituloRelatorio);
            document.add(new Paragraph(" "));

            for (Coleta coleta : coletas) {

                Font bold = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12);
                Font normal = FontFactory.getFont(FontFactory.HELVETICA, 12);
                // ----------------------------------------------
                Paragraph coletaInfo = new Paragraph();

                // --------------------------------------
                coletaInfo.add(new Chunk("Coleta ID: ", bold));
                coletaInfo.add(new Chunk(String.valueOf(coleta.getIdColeta()), normal));
                coletaInfo.add(Chunk.NEWLINE);

                // --------------------------------------
                coletaInfo.add(new Chunk("Local: ", bold));
                coletaInfo.add(new Chunk(
                        coleta.getLocal() != null ? coleta.getLocal() : "-",
                        normal
                ));
                coletaInfo.add(Chunk.NEWLINE);

                // --------------------------------------
                String statusFormatado = "-";
                if (coleta.getStatus() != null) {
                    String s = coleta.getStatus().name().toLowerCase();
                    statusFormatado = s.substring(0, 1).toUpperCase() + s.substring(1);
                }

                coletaInfo.add(new Chunk("Status: ", bold));
                coletaInfo.add(new Chunk(statusFormatado, normal));
                coletaInfo.add(Chunk.NEWLINE);

                document.add(coletaInfo);
                document.add(new Paragraph(" "));

                PdfPTable tabela = new PdfPTable(8);
                tabela.setWidths(new float[]{1, 3, 2, 2, 2, 3, 3, 3});
                tabela.setWidthPercentage(100);
                Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD);

                tabela.addCell(new Phrase("ID", headerFont));
                tabela.addCell(new Phrase("Responsável", headerFont));
                tabela.addCell(new Phrase("Talhão", headerFont));
                tabela.addCell(new Phrase("Parcela", headerFont));
                tabela.addCell(new Phrase("Vértice", headerFont));
                tabela.addCell(new Phrase("Profundidade", headerFont));
                tabela.addCell(new Phrase("Tratamento", headerFont));
                tabela.addCell(new Phrase("Observações", headerFont));

                if (coleta.getAmostras() != null) {
                    for (Amostra a : coleta.getAmostras()) {

                        tabela.addCell(String.valueOf(a.getIdAmostra()));
                        tabela.addCell(a.getResponsavel());
                        tabela.addCell(a.getTalhao());
                        tabela.addCell(a.getParcela());
                        tabela.addCell(a.getVertice());
                        tabela.addCell(a.getProfundidade());
                        tabela.addCell(a.getTratamento() != null ? a.getTratamento() : "-");
                        tabela.addCell(a.getObservacao() != null ? a.getObservacao() : "-");
                    }
                }

                document.add(tabela);
                document.add(new Paragraph(" "));
                LineSeparator linha = new LineSeparator();
                linha.setLineWidth(1f);

                document.add(new Chunk(linha));
                document.add(new Paragraph(" "));
            }

            document.close();

        } catch (Exception e) {
            e.printStackTrace();
        }

        return new ByteArrayInputStream(out.toByteArray());
    }
}