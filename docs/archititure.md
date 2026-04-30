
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


Domínio
Aqui temos todas as regras de negócio e entidades do nosso sistema, o domínio é o coração do nosso sistema, ele define o que  deve acontecer e é responsabilidade da infra adaptar isso, o domínio é a mais proxima do negócio em si, então é importante utilizar termos técnicos, já que estamos lidando com problemas reais, por exemplo quando fui criar a regra de negócio para validar e criptografar senhas coloquei "EncrypterHash" o domínio não tem que saber disso, a nomenclatura mais proxima do correto foi "PasswordProtection" manti a linguagem de negócios, e deixei que a infra resolvesse isso.

Infraestrutura

Essa parte lida exatamente com questões técnicas, bibliotecas e outras dependências de fora, a infraestrutura deve sempre lidar com a questão técnica, é extritamente proíbido que outra parte do sistema tenha essa responsabilidade, devemos sempre abstrair isso de outras partes.





Dia 2:

Hoje consegui implementar uma regra de negócio do dominio, a regra em específico era de que, toda senha precisava ser criptografada e validada.
Implementei essa regra de negócio com um adapter do bcrypt, e injetei a dependência no serviço de autenticação.
Também entendi a diferença entre DAO e Repository
Criei algumas interfaces para facilitar e deixar a aplicação mais robusta.
Aprendi também a criar um mock de database utilizando uma prática chamada "in-memory" basicamente em vez de eu lidar com a implementação real e banco de dados, utilizei um array e garanti que mock é igual o repositório com um contrato.
Agora o serviço de Autenticação tem duas dependências, uma de validação de senhas usando o hash, outra para lidar com lógica de acesso do banco de dados



Dia ? 

Decidi usar o pino como logger apenas nas partes mais críticas do sistema por enquanto, futuramente vou evoluir


Entidade e Vos: 


Entendi, seria mais ou menos assim então, vamos supor temos uma intenção de registro no nosso sistema, esse registro chega no controller -> passa pelo Service, o Service acopla  essa entidade de Usuário no fluxo dele antes de persistir no repositório por exemplo, e se existe essa entidade podemos concluir que os dados do req.body ainda não são nada praticamente,  só vira realmente um Usuário real do sistema a partir do momento em que a entidade é chamada com seus values objects, pra validar os dados antes de realmente se tornar uma entity, de 0-10 quanto está correto?

