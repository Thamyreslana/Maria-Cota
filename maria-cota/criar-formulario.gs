/**
 * Maria Cota — cria o formulário do teste de compreensão.
 *
 * Como usar:
 * 1. Entre em https://script.google.com e clique em "Novo projeto".
 * 2. Apague o que estiver no editor, cole este arquivo inteiro e salve (Ctrl+S).
 * 3. Clique em "Executar". Na primeira vez o Google pede permissão:
 *    "Revisar permissões" > escolha sua conta > "Avançado" > "Acessar projeto" > "Permitir".
 * 4. Embaixo, em "Registro de execução", aparecem 3 links:
 *    o link para enviar às pessoas, o link para editar e a planilha de respostas.
 */
function criarFormulario() {
  var form = FormApp.create('Maria Cota: teste de compreensão');
  form.setDescription(
    'Obrigado por ajudar! Quem está sendo testado é o site, não você. ' +
    'Seu nome fica só com a equipe; no relatório você aparece como P1, P2, P3...'
  );
  form.setCollectEmail(true);              // pergunta 1: e-mail (coletado automaticamente)
  form.setLimitOneResponsePerUser(true);   // 1 resposta por conta Google
  form.setPublishingSummary(false);        // ninguém vê as respostas dos outros
  form.setConfirmationMessage('Pronto! Muito obrigado pela sua participação.');

  // Termo (curto). Para menores de 18, quem marca é o responsável.
  form.addCheckboxItem()
    .setTitle('Termo de participação')
    .setHelpText('Se a pessoa tiver menos de 18 anos, quem marca é o pai, a mãe ou o responsável.')
    .setChoiceValues(['Concordo em participar e autorizo o uso anônimo das respostas'])
    .setRequired(true);

  form.addTextItem().setTitle('Nome').setRequired(true);

  form.addTextItem()
    .setTitle('Idade')
    .setValidation(FormApp.createTextValidation()
      .requireNumberBetween(1, 120)
      .setHelpText('Digite só o número, por exemplo 11.')
      .build())
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Você já tinha ouvido falar sobre esses termos?')
    .setHelpText('Marque todos que você já tinha ouvido.')
    .setChoiceValues(['Token', 'Blockchain', 'Cota', 'Nenhum deles'])
    .setRequired(true);

  form.addParagraphTextItem().setTitle('O que é um token?').setRequired(true);
  form.addParagraphTextItem().setTitle('O que é blockchain?').setRequired(true);
  form.addParagraphTextItem().setTitle('O que é cota?').setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('O site te ajudou a entender melhor esses termos?')
    .setChoiceValues(['Sim', 'Em parte', 'Não'])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Caso não, por quê?')
    .setHelpText('Responda se marcou "Em parte" ou "Não".');

  var planilha = SpreadsheetApp.create('Maria Cota: respostas do teste (dados privados)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());

  Logger.log('Link para enviar às pessoas: ' + form.getPublishedUrl());
  Logger.log('Link para editar:            ' + form.getEditUrl());
  Logger.log('Planilha de respostas:       ' + planilha.getUrl());
}
