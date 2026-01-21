document.getElementById('calcularBtn').addEventListener('click', function() {
  // Pega os valores dos inputs
  const materiais = parseFloat(document.getElementById('materiais').value) || 0;
  const tempo = parseFloat(document.getElementById('tempo').value) || 0;
  const valorHora = parseFloat(document.getElementById('valorHora').value) || 0;
  const lucro = parseFloat(document.getElementById('lucro').value) || 0;
  const quantidade = parseFloat(document.getElementById('quantidade').value) || 1;

  // Validação simples
  if (quantidade <= 0) {
    alert("A quantidade deve ser pelo menos 1.");
    return;
  }

  // Cálculo
  const custoTotal = materiais + (tempo * valorHora);
  const precoUnitario = (custoTotal / quantidade) * (1 + lucro / 100);

  // Exibe o resultado
  const resultadoDiv = document.getElementById('resultado');
  resultadoDiv.innerHTML = `
    Seu produto deve ser vendido por 
    <strong>R$ ${precoUnitario.toFixed(2).replace('.', ',')}</strong> cada.
    <br><small style="display:block; margin-top:8px; color:#7c6a63;">
      Valor justo pelo seu tempo, talento e custos!
    </small>
  `;
  resultadoDiv.classList.add('show');
});