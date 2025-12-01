Tarefa (O que deve ser testado)

Seu arquivo de teste (auth.test.js) deve conter no mínimo 6 testes (test()) que cubram
as seguintes especificações. Utilize os Jest Matchers adequados para cada
validação.

I. Cenários de Sucesso (2 testes)

Teste Descrição

T1. Login de Aluno
Válido

Deve retornar sucesso (true) ao usar as credenciais
do aluno (aluno1).

T2. Mensagem de
Sucesso

A mensagem de retorno para o login do professor
deve conter a palavra "sucesso".

II. Cenários de Falha por Credenciais (2 testes)

Teste Descrição

T3. Senha Incorreta Deve retornar falha (false) quando a senha está
errada para um usuário existente (ex: aluno1).

T4. Usuário Inexistente Deve retornar um objeto de resultado que
corresponda exatamente ao objeto de erro de
credenciais inválidas.

III. Cenários de Erro por Dados Ausentes (2 testes)

Teste Descrição

T5. Senha Ausente Se o nome de usuário for fornecido, mas a senha for
uma string vazia (''), a mensagem de erro deve estar
definida e ser a mensagem de "campos
obrigatórios".

T6. Estrutura do Objeto
de Falha

O objeto retornado em qualquer cenário de falha (ex:
campos ausentes) deve conter a estrutura {
success: false, message: string }.

1. Execução (40%): O teste deve rodar sem erros (PASS) quando executado pelo
Jest.
2. Corretude (40%): O teste deve cobrir o cenário especificado e garantir o
comportamento correto.
3. Uso do Matcher (20%): O aluno deve usar o Matcher adequado (ou o sugerido
na tabela) para a validação.