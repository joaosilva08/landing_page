(() => {
  'use strict'

  const forms = document.querySelectorAll('.needs-validation')

  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      // Se NÃO for válido, para o evento e não deixa enviar
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }
      
      // Se for válido, adiciona as classes de sucesso e deixa prosseguir para o e-mail
      form.classList.add('was-validated')
    }, false)
  })
})()