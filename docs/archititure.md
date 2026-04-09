
controllers -> Recebe requisição valida o básico e chama service (caso de uso)

LoginController <- /login Usuário vai enviar credenciais a partir desse endpoint 
LoginController extrai body e valida.  
LoginController chama LoginUseCase
LoginUseCase pede usuário ao UserRepository
UserRepository consulta Postgres
LoginUseCase compara usuário senha e gera token.
LoginController devolve 200 com token.