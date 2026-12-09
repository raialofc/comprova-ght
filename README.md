# Comprova GHT (protótipo)

App web instalável (PWA) para o motorista fotografar o canhoto/NF, gerar PDF e enviar.

## O que faz
- Foto pela câmera (várias páginas), com modo documento (P&B, contraste) e girar/remover página.
- Lê o código de barras da DANFE (chave de acesso, 44 dígitos) e valida o dígito verificador.
- Nomeia o PDF automaticamente: `NF_<numero>_S<serie>_<AAAAMMDD>_<motorista>.pdf`.
- Envia pelo menu de compartilhamento do celular, ou baixa o PDF.

## O que NÃO faz ainda
- Envio automático para a GHT, login/SSO, armazenamento central, trilha de auditoria.
- Não deve receber notas reais (LGPD) antes de aprovação da TI.

## Publicar para teste (GitHub Pages)
1. Crie um repositório PRIVADO e suba estes arquivos na raiz.
2. Settings > Pages > Deploy from a branch > main / (root).
   (Pages privado depende do plano do GitHub; no plano gratuito o site é público. Use só dados fictícios.)
3. Abra o endereço no celular (HTTPS) e use "Adicionar à tela inicial".

## Teste rápido
Use uma DANFE fictícia com código Code 128 de 44 dígitos válidos.
