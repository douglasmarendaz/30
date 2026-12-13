# Aniversário 30 anos — página de confirmação

Página estática (GitHub Pages) que grava cada confirmação na linha do convidado, na própria planilha de convidados, via Apps Script.

## Arquivos
- `index.html` — a página. Publicar na raiz do repositório `douglasmarendaz/30` (branch `main`).
- `apps-script.gs` — colar em Extensões › Apps Script da planilha de convidados ("Teste - Festa 30 anos", aba Convidados), implantar como App da Web (Executar como: Eu; Acesso: Qualquer pessoa) e copiar a URL `/exec`.

## Ligar o envio
No `index.html`, troque `COLE_AQUI_A_URL_DO_APPS_SCRIPT` pela URL `/exec`. Enquanto não trocar, o botão Confirmar mostra "Prévia".

## Links por convidado
- Individual: `https://douglasmarendaz.github.io/30/?n=Nome`
- Com acompanhante: `?t=a&n=Nome`
- Personalizado (filhos, até +3): `?t=p&n=Nome`
