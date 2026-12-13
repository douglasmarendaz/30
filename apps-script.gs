// Apps Script da planilha de convidados ("Teste - Festa 30 anos").
// Planilha > Extensões > Apps Script > cole este código > Implantar > Nova implantação
// Tipo: App da Web | Executar como: Eu | Quem pode acessar: Qualquer pessoa
// Copie a URL que termina em /exec e cole em ENDPOINT no index.html.
//
// Cada link de convite leva o nome do convidado exatamente como está na coluna "Convidado".
// Quando a pessoa confirma, o script:
//   1) preenche as colunas de resposta na linha dela, na aba de convidados;
//   2) guarda uma cópia completa da resposta na aba "Respostas" (histórico).

const ABA_CONVIDADOS = 'Convidados';
const ABA_RESPOSTAS = 'Respostas';
const COLUNAS_RESPOSTA = ['Vai?', 'Qtd. acompanhantes', 'Quem vem junto', 'Alimentação', 'Restrição alimentar', 'Música', 'Recado', 'Respondido em'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = e.parameter || {};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const agora = new Date();
    const limpa = (v) => String(v || '').slice(0, 500).replace(/^[=+\-@]/, "'$&");
    const quemVem = [limpa(p.nomeAcompanhante), limpa(p.nomesFamilia)].filter(String).join(', ');

    // 1) Histórico completo
    const log = ss.getSheetByName(ABA_RESPOSTAS) || ss.insertSheet(ABA_RESPOSTAS);
    if (log.getLastRow() === 0) {
      log.appendRow(['Data/hora', 'Link de', 'Nome digitado', 'Tipo de convite', 'Vai?', 'Qtd. acompanhantes',
                     'Quem vem junto', 'Alimentação', 'Restrição alimentar', 'Música', 'Recado', 'Achou na lista?']);
    }

    // 2) Linha do convidado na lista
    const aba = ss.getSheetByName(ABA_CONVIDADOS);
    let achou = 'Não';
    if (aba && p.id) {
      const dados = aba.getDataRange().getValues();
      let linhaCab = dados.findIndex(r => String(r[0]).trim() === 'Convidado');
      if (linhaCab >= 0) {
        const cab = dados[linhaCab].map(String);
        const col = {};
        COLUNAS_RESPOSTA.forEach(nome => {
          let i = cab.indexOf(nome);
          if (i < 0) {
            i = cab.length;
            cab.push(nome);
            aba.getRange(linhaCab + 1, i + 1).setValue(nome).setFontWeight('bold');
          }
          col[nome] = i + 1;
        });
        const alvo = String(p.id).trim().toLowerCase();
        for (let r = linhaCab + 1; r < dados.length; r++) {
          if (String(dados[r][0]).trim().toLowerCase() === alvo) {
            const linha = r + 1;
            const valores = {
              'Vai?': limpa(p.vai),
              'Qtd. acompanhantes': Number(p.qtdAcompanhantes || 0),
              'Quem vem junto': quemVem,
              'Alimentação': limpa(p.alimentacao),
              'Restrição alimentar': limpa(p.restricao),
              'Música': limpa(p.musica),
              'Recado': limpa(p.recado),
              'Respondido em': agora
            };
            Object.keys(valores).forEach(k => aba.getRange(linha, col[k]).setValue(valores[k]));
            achou = 'Sim';
            break;
          }
        }
      }
    }

    log.appendRow([agora, limpa(p.id), limpa(p.nome), limpa(p.tipo), limpa(p.vai), Number(p.qtdAcompanhantes || 0),
                   quemVem, limpa(p.alimentacao), limpa(p.restricao), limpa(p.musica), limpa(p.recado), achou]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
