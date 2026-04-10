
controllers -> Recebe requisição valida o básico e chama service (caso de uso)

LoginController <- /login Usuário vai enviar credenciais a partir desse endpoint 
LoginController extrai body e valida.  
LoginController chama LoginUseCase
LoginUseCase pede usuário ao UserRepository
UserRepository consulta Postgres
LoginUseCase compara usuário senha e gera token.
LoginController devolve 200 com token.

Guia de responsabilidades:

O Controllador deve receber a requisição validar regras simples envolvendo o corpo da requisição.
Após isso o Controllador deve chamar o Service ou um caso de uso para orquestrar o objetivo daquele recurso.
O Controllador não pode conhecer camadas como repository, nem lidar com regras de negócio.
O Service fica encarregado de ser o "man-in-the-middle" ele conecta e orquestra as partes do nosso sistema, um exemplo é o Servico de validar usuário antes de fornecer um token, o serviço pede para o repositório buscar por aquele usuário no banco de dados, ele não fica é encarregado pela lógica de acesso ao banco de dados, porém pode validar lógicas de negócios e outras validações juntamente com o domínio.
O Repositório é a infraestrutura de dados, ele tem como responsabilidade se comunicar diretamente com o serviço de banco de dados, podemos ter vários métodos diferentes de acordo com cada caso, SELECT, INSERT, DELETE, o repositório pode lidar com todas execções que envolvem conexão com banco de dados e também queries mal-formadas.