const { login } = require('../auth.js')

describe('INICIO DA PROVA', () => {
  
  describe('Cenários de Sucesso', () => {
    test('Login de Aluno Válido', () => {
      const result = login('aluno1', 'senha_1')
      expect(result.success).toBe(true)
    })

    test('Mensagem de Sucesso', () => {
      const result = login('professor', 'senha_2')
      expect(result.message).toContain('sucesso')
    })
  })

  describe('Cenários de Falha por Credenciais', () => {
    test('Senha Incorreta', () => {
      const result = login('aluno1', 'senha_errada')
      expect(result.success).toBe(false)
    })

    test('Usuário Inexistente', () => {
      const result = login('usuario_inexistente', 'qualquer_senha')
      expect(result).toEqual({
        success: false,
        message: 'Credenciais inválidas.'
      })
    })
  })

  describe('Cenários de Erro por Dados Ausentes', () => {
    test('Senha Ausente', () => {
      const result = login('aluno1', '')
      expect(result.message).toBe('Nome de usuário e senha são obrigatórios.')
    })

    test('Estrutura do Objeto de Falha', () => {
      const result = login('usuario_inexistente', 'senha_qualquer')
      expect(result).toEqual({
        success: false,
        message: expect.any(String)
      })
    })
  })
})
